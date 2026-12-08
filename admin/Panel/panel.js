const ventasChart = document.getElementById('ventasChart');

new Chart(ventasChart, {
    type: 'line',

    data: {
        labels: [
            'Enero',
            'Febrero',
            'Marzo',
            'Abril',
            'Mayo',
            'Junio'
        ],

        datasets: [{
            label: 'Ventas',

            data: [
                1200,
                1900,
                1700,
                2400,
                3200,
                2900
            ],

            borderColor: '#f1c40f',
            backgroundColor: 'rgba(241,196,15,0.2)',
            fill: true,
            tension: 0.4
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});