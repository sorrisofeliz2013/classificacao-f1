const abaPilotos = document.querySelector("#aba-pilotos");
const abaConstrutores = document.querySelector("#aba-construtores");
const campoTemporada = document.querySelector("#temporada");
const botaoBuscar = document.querySelector("#buscar");
const statusEl = document.querySelector("#status");
const tituloTabela = document.querySelector("#titulo-tabela");
const tabelaWrap = document.querySelector("#tabela-wrap");
const cabecalhoLinha = document.querySelector("#cabecalho-linha");
const corpoTabela = document.querySelector("#corpo-tabela");

let tipoAtual = "pilotos";

function criarCelula(texto, tag = "td") {
	const celula = document.createElement(tag);
	celula.textContent = texto;
	return celula;
}

function definirTipo(novoTipo) {
	if (novoTipo === tipoAtual) {
		return;
	}

	tipoAtual = novoTipo;
	const modoPilotos = tipoAtual === "pilotos";

	abaPilotos.classList.toggle("ativa", modoPilotos);
	abaPilotos.setAttribute("aria-pressed", String(modoPilotos));

	abaConstrutores.classList.toggle("ativa", !modoPilotos);
	abaConstrutores.setAttribute("aria-pressed", String(!modoPilotos));

	carregarClassificacao();
}

function alternarControles(desabilitar) {
	botaoBuscar.disabled = desabilitar;
	abaPilotos.disabled = desabilitar;
	abaConstrutores.disabled = desabilitar;
}

function montarCabecalho(colunas) {
	cabecalhoLinha.textContent = "";
	colunas.forEach(function(titulo) {
		cabecalhoLinha.append(criarCelula(titulo, "th"));
	});
}

async function carregarClassificacao() {
	const temporada = campoTemporada.value;
	const modoConstrutores = tipoAtual === "construtores";
	const endpoint = modoConstrutores
		? "constructors-championship"
		: "drivers-championship";
	const url = `https://f1api.dev/api/${temporada}/${endpoint}`;

	statusEl.textContent = "Carregando classificação...";
	statusEl.className = "status-info";
	tituloTabela.textContent = "";
	cabecalhoLinha.textContent = "";
	corpoTabela.textContent = "";
	tabelaWrap.hidden = true;
	alternarControles(true);

	try {
		const resposta = await fetch(url);

		if (!resposta.ok) {
			throw new Error(`Erro HTTP: ${resposta.status}`);
		}

		const dados = await resposta.json();
		const lista = modoConstrutores
			? dados.constructors_championship
			: dados.drivers_championship;

		if (!lista || lista.length === 0) {
			statusEl.textContent = "Nenhum resultado encontrado para essa temporada.";
			statusEl.className = "status-info";
			return;
		}

		const nomeRanking = modoConstrutores ? "Construtores" : "Pilotos";
		tituloTabela.textContent = `${nomeRanking} — Temporada ${dados.season}`;
		statusEl.textContent = "";
		statusEl.className = "";

		if (modoConstrutores) {
			montarCabecalho(["Pos.", "Equipe", "País", "Pontos", "Vitórias"]);

			lista.forEach(function(item) {
				const linha = document.createElement("tr");
				const equipe = item.team?.teamName || item.teamId || "-";
				const pais = item.team?.country || "-";

				linha.append(
					criarCelula(item.position ?? "-"),
					criarCelula(equipe),
					criarCelula(pais),
					criarCelula(item.points ?? 0),
					criarCelula(item.wins ?? 0)
				);

				corpoTabela.append(linha);
			});
		} else {
			montarCabecalho(["Pos.", "Piloto", "Equipe", "Pontos", "Vitórias"]);

			lista.forEach(function(item) {
				const linha = document.createElement("tr");
				const nomePiloto = item.driver
					? `${item.driver.name} ${item.driver.surname}`
					: item.driverId;
				const equipe = item.team?.teamName || "-";

				linha.append(
					criarCelula(item.position ?? "-"),
					criarCelula(nomePiloto),
					criarCelula(equipe),
					criarCelula(item.points ?? 0),
					criarCelula(item.wins ?? 0)
				);

				corpoTabela.append(linha);
			});
		}

		tabelaWrap.hidden = false;
	} catch (erro) {
		console.error(erro);
		statusEl.textContent = "Não foi possível carregar os dados. Verifique sua conexão e tente novamente.";
		statusEl.className = "status-erro";
	} finally {
		alternarControles(false);
	}
}

abaPilotos.addEventListener("click", function() {
	definirTipo("pilotos");
});
abaConstrutores.addEventListener("click", function() {
	definirTipo("construtores");
});
botaoBuscar.addEventListener("click", carregarClassificacao);
campoTemporada.addEventListener("change", carregarClassificacao);

carregarClassificacao();
