const predictions = [149.30461909828676,146.46999032685537,130.94382234592894,128.54285295591646,131.41531543767815,130.93947438005756,145.3707198040724,156.62483368974821,149.53910318851135,133.694100403522,132.1129295809157,129.18621305594655,131.4157907668061,146.70636318198598,151.61021900210218,152.47606840022144,133.39709805375685,129.6355822227465,130.91130519172793,129.7752721882287,148.3106074661212,152.3739696078233,149.561772088941,134.0810441698317,132.101635833383,131.19952717035963,131.70389833208296,159.8609750793011,148.4301297962076,148.75282473715544,137.8019806746249,134.96496683228537,132.81127013806184,132.26209294031332,151.1933210624368,154.32224199841957,152.60644777541984,138.45932643539066,132.36705781269202,132.18341077182978,132.18341077182978,151.9380308997374,155.3545336017806,150.9830905714984,137.74755509238162,131.548422884479,131.8169805122571,131.8169805122571,150.65811909092218,154.21927586614285,151.36694609199634,136.8472463678272,129.75748887420838,130.15683365751698,132.03521947685817,150.21200109952116,153.19322739124635,149.29294130405555,131.83727190130747,130.5077591376824,130.54100856521444,130.42492865926096,150.6331581466191,153.47151946677306,147.9876557828883,133.50782414441318,130.0613529358635,129.5549684102833,130.9685745739041,150.99968948222545,154.10301157166776,145.8052951269354,133.69230553240718,130.7074274269259,129.12037118145727,129.00429127550382,149.4228383828603,151.9861637510914,146.58103904816267,134.14109374318198,130.66199946259022,130.27169484296346,130.27169484296346,153.5661522613267,153.08468087709986,146.50732039350925,134.39869946990942,132.17955718475818,130.52950270208555,130.52950270208555];
const horizon = document.getElementById('horizon');
const formatDate = new Intl.DateTimeFormat('es', { dateStyle: 'medium', timeZone: 'UTC' });
const formatDemand = new Intl.NumberFormat('es', { maximumFractionDigits: 2 });

function renderChart(predictions) {
    const canvas = document.getElementById('forecastChart');
    const { width, height } = canvas.parentElement.getBoundingClientRect();
    const plotWidth = canvas.clientWidth || width;
    const plotHeight = canvas.clientHeight || height;
    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = Math.round(plotWidth * pixelRatio);
    canvas.height = Math.round(plotHeight * pixelRatio);

    const ctx = canvas.getContext('2d');
    ctx.scale(pixelRatio, pixelRatio);
    const left = 48;
    const right = plotWidth - 16;
    const top = 18;
    const bottom = plotHeight - 42;
    const min = Math.floor(Math.min(...predictions) / 10) * 10;
    const max = Math.max(min + 10, Math.ceil(Math.max(...predictions) / 10) * 10);
    const x = (index) => predictions.length === 1
        ? (left + right) / 2
        : left + index / (predictions.length - 1) * (right - left);
    const y = (value) => bottom - (value - min) / (max - min) * (bottom - top);

    ctx.font = '12px system-ui';
    ctx.fillStyle = '#cbd5e1';
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let tick = 0; tick <= 4; tick++) {
        const value = min + tick * (max - min) / 4;
        ctx.fillText(value.toLocaleString('es'), left - 8, y(value));
        ctx.beginPath();
        ctx.moveTo(left, y(value));
        ctx.lineTo(right, y(value));
        ctx.stroke();
    }

    ctx.strokeStyle = '#a5b4fc';
    ctx.fillStyle = '#a5b4fc';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    predictions.forEach((value, index) => {
        if (index === 0) ctx.moveTo(x(index), y(value));
        else ctx.lineTo(x(index), y(value));
    });
    ctx.stroke();
    predictions.forEach((value, index) => {
        ctx.beginPath();
        ctx.arc(x(index), y(value), 2.5, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'center';
    ctx.fillText('Día 1', left, bottom + 21);
    if (predictions.length > 1) {
        ctx.textAlign = 'right';
        ctx.fillText(`Día ${predictions.length}`, right, bottom + 21);
    }
}

function updateDemo() {
    const days = Number(horizon.value);
    const lastDate = new Date(Date.UTC(2024, 11, 30 + days));
    const selected = predictions.slice(0, days);
    document.getElementById('days').textContent = days === 1 ? '1 día' : `${days} días`;
    document.getElementById('forecast-status').textContent =
        `Demanda estimada el ${formatDate.format(lastDate)} · ${formatDemand.format(selected.at(-1))} unidades simuladas`;
    renderChart(selected);
}

horizon.addEventListener('input', updateDemo);
window.addEventListener('resize', updateDemo);
updateDemo();
