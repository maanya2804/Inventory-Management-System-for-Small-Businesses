// Simple Chart Library - Working Implementation
class SimpleChart {
    constructor(canvasId, type, data, options = {}) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.warn(`Canvas element with ID '${canvasId}' not found`);
            return;
        }
        this.ctx = this.canvas.getContext('2d');
        if (!this.ctx) {
            console.warn(`Could not get 2D context for canvas '${canvasId}'`);
            return;
        }
        this.type = type;
        this.data = data;
        this.options = options;
        this.draw();
    }

    draw() {
        if (!this.canvas || !this.ctx) return;

        // Set canvas size
        const containerWidth = this.canvas.offsetWidth || 400;
        const containerHeight = this.canvas.offsetHeight || 300;
        this.canvas.width = containerWidth;
        this.canvas.height = containerHeight;

        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        if (this.type === 'line') {
            this.drawLineChart();
        } else if (this.type === 'bar') {
            this.drawBarChart();
        } else if (this.type === 'doughnut') {
            this.drawDoughnutChart();
        }
    }

    drawLineChart() {
        const labels = this.data.labels;
        const datasets = this.data.datasets;
        const padding = 40;
        const chartWidth = this.canvas.width - padding * 2;
        const chartHeight = this.canvas.height - padding * 2;

        // Draw axes
        this.ctx.strokeStyle = '#e5e7eb';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.moveTo(padding, padding);
        this.ctx.lineTo(padding, this.canvas.height - padding);
        this.ctx.lineTo(this.canvas.width - padding, this.canvas.height - padding);
        this.ctx.stroke();

        // Draw data
        datasets.forEach(dataset => {
            const data = dataset.data;
            const maxValue = Math.max(...data);
            const xStep = chartWidth / (data.length - 1);
            const yScale = chartHeight / maxValue;

            // Draw line
            this.ctx.strokeStyle = dataset.borderColor || '#667eea';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();

            data.forEach((value, index) => {
                const x = padding + index * xStep;
                const y = this.canvas.height - padding - (value * yScale);

                if (index === 0) {
                    this.ctx.moveTo(x, y);
                } else {
                    this.ctx.lineTo(x, y);
                }
            });

            this.ctx.stroke();

            // Draw points
            this.ctx.fillStyle = dataset.borderColor || '#667eea';
            data.forEach((value, index) => {
                const x = padding + index * xStep;
                const y = this.canvas.height - padding - (value * yScale);
                this.ctx.beginPath();
                this.ctx.arc(x, y, 4, 0, Math.PI * 2);
                this.ctx.fill();
            });
        });

        // Draw labels
        this.ctx.fillStyle = '#374151';
        this.ctx.font = '12px sans-serif';
        labels.forEach((label, index) => {
            const x = padding + (index * chartWidth / (labels.length - 1));
            this.ctx.fillText(label, x - 15, this.canvas.height - padding + 20);
        });
    }

    drawBarChart() {
        const labels = this.data.labels;
        const datasets = this.data.datasets;
        const padding = 40;
        const chartWidth = this.canvas.width - padding * 2;
        const chartHeight = this.canvas.height - padding * 2;

        // Draw axes
        this.ctx.strokeStyle = '#e5e7eb';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.moveTo(padding, padding);
        this.ctx.lineTo(padding, this.canvas.height - padding);
        this.ctx.lineTo(this.canvas.width - padding, this.canvas.height - padding);
        this.ctx.stroke();

        // Draw bars
        const barWidth = chartWidth / labels.length * 0.6;
        const barSpacing = chartWidth / labels.length;

        datasets.forEach(dataset => {
            const data = dataset.data;
            const colors = dataset.backgroundColor || ['#667eea'];
            const maxValue = Math.max(...data);

            data.forEach((value, index) => {
                const x = padding + index * barSpacing + (barSpacing - barWidth) / 2;
                const barHeight = (value / maxValue) * chartHeight;
                const y = this.canvas.height - padding - barHeight;

                // Draw bar
                this.ctx.fillStyle = colors[index % colors.length];
                this.ctx.fillRect(x, y, barWidth, barHeight);

                // Draw value on top
                this.ctx.fillStyle = '#374151';
                this.ctx.font = 'bold 12px sans-serif';
                this.ctx.fillText(value, x + barWidth/2 - 10, y - 5);
            });
        });

        // Draw labels
        this.ctx.fillStyle = '#374151';
        this.ctx.font = '12px sans-serif';
        labels.forEach((label, index) => {
            const x = padding + index * barSpacing + barSpacing/2;
            this.ctx.fillText(label, x - 20, this.canvas.height - padding + 20);
        });
    }

    drawDoughnutChart() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const radius = Math.min(this.canvas.width, this.canvas.height) / 3;
        const data = this.data.datasets[0].data;
        const colors = this.data.datasets[0].backgroundColor || ['#667eea'];
        const total = data.reduce((sum, val) => sum + val, 0);

        let currentAngle = -Math.PI / 2;

        data.forEach((value, index) => {
            const sliceAngle = (value / total) * Math.PI * 2;

            // Draw slice
            this.ctx.fillStyle = colors[index % colors.length];
            this.ctx.beginPath();
            this.ctx.moveTo(centerX, centerY);
            this.ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
            this.ctx.closePath();
            this.ctx.fill();

            // Draw label
            const labelAngle = currentAngle + sliceAngle / 2;
            const labelX = centerX + Math.cos(labelAngle) * (radius + 20);
            const labelY = centerY + Math.sin(labelAngle) * (radius + 20);

            this.ctx.fillStyle = '#374151';
            this.ctx.font = '12px sans-serif';
            this.ctx.fillText(`${value}`, labelX - 10, labelY);

            currentAngle += sliceAngle;
        });
    }

    destroy() {
        // Simple cleanup
        if (this.ctx && this.canvas) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

// Global Chart replacement
window.Chart = SimpleChart;
