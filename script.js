const converterParaMinutos = valor => {
    if (!valor) return 0;
    const [h, m] = valor.split(':').map(Number);
    return h * 60 + m;
};

const formatarParaString = totalMinutos => {
    let m = totalMinutos % 1440;
    if (m < 0) m += 1440;
    return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

function sugerirAlmoco() {
    const valorEntrada = document.getElementById('entrada').value;
    if (valorEntrada) {
        const minutosEntrada = converterParaMinutos(valorEntrada);
        document.getElementById('inicioAlmoco').value = formatarParaString(minutosEntrada + 240);
    }
}

function calcular() {
    const entradaValor = document.getElementById('entrada').value;
    const cargaValor = document.getElementById('carga').value;
    const almocoValor = document.getElementById('inicioAlmoco').value;

    if (!entradaValor || !cargaValor || !almocoValor) {
        alert("Preencha todos os campos.");
        return;
    }

    const entrada = converterParaMinutos(entradaValor);
    const carga = converterParaMinutos(cargaValor);
    const almoco = converterParaMinutos(almocoValor);
    
    let duracao = 60;
    document.getElementsByName('duracao').forEach(opcao => {
        if (opcao.checked) duracao = parseInt(opcao.value);
    });

    let duracaoFinal = duracao;
    let mostrarAviso = false;
    let minimoLegal = 0;

    if (carga > 240 && carga <= 360) minimoLegal = 15;
    else if (carga > 360) minimoLegal = 60;

    if (duracao < minimoLegal) {
        duracaoFinal = minimoLegal;
        mostrarAviso = true;
    }

    const r1 = entrada;
    const r2 = almoco;
    const r3 = almoco + duracaoFinal;
    const r4 = entrada + carga + duracaoFinal;

    document.getElementById('h1').innerText = formatarParaString(r1);
    document.getElementById('h2').innerText = formatarParaString(r2);
    document.getElementById('h3').innerText = formatarParaString(r3);
    document.getElementById('h4').innerText = formatarParaString(r4);

    const caixaMensagem = document.getElementById('msgCLT');
    if (mostrarAviso) {
        caixaMensagem.style.display = 'block';
        caixaMensagem.innerText = `⚠️ Ajuste Legal: Intervalo mínimo de ${minimoLegal} min aplicado.`;
    } else {
        caixaMensagem.style.display = 'none';
    }

    document.getElementById('sobreposicao').classList.add('mostrar');
}

function fechar() {
    document.getElementById('sobreposicao').classList.remove('mostrar');
}