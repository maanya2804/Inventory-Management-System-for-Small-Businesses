// Ultra Simple Chart Library - Guaranteed to Work
class UltraSimpleChart {
    constructor(canvasId, type, data, options = {}) {
        this.canvasId = canvasId;
        this.type = type;
        this.data = data;
        this.options = options;
        this.render();
    }

    render() {
        const container = document.getElementById(this.canvasId);
        if (!container) {
            console.warn(`Container element with ID '${this.canvasId}' not found`);
            return;
        }

        // Clear container
        container.innerHTML = '';
        
        // Create chart based on type
        if (this.type === 'line') {
            this.renderLineChart(container);
        } else if (this.type === 'bar') {
            this.renderBarChart(container);
        } else if (this.type === 'doughnut') {
            this.renderDoughnutChart(container);
        }
    }

    renderLineChart(container) {
        const labels = this.data.labels || [];
        const datasets = this.data.datasets || [];
        const maxValue = Math.max(...datasets.flatMap(d => d.data));
        
        // Create chart container
        container.innerHTML = `
            <div style="width: 100%; height: 300px; position: relative; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; background: white;">
                <div style="display: flex; align-items: flex-end; height: 200px; gap: 10px;">
                    ${labels.map((label, i) => {
                        const value = datasets[0]?.data[i] || 0;
                        const height = (value / maxValue) * 180;
                        return `
                            <div style="flex: 1; display: flex; flex-direction: column; align-items: center;">
                                <div style="height: ${height}px; width: 2px; background: ${datasets[0]?.borderColor || '#667eea'}; position: relative;">
                                    <div style="position: absolute; top: -8px; left: -4px; width: 10px; height: 10px; background: ${datasets[0]?.borderColor || '#667eea'}; border-radius: 50%;"></div>
                                </div>
                                <div style="font-size: 11px; color: #6b7280; margin-top: 5px;">${label}</div>
                            </div>
                        `;
                    }).join('')}
                </div>
                <div style="margin-top: 10px; font-size: 12px; color: #374151; font-weight: 600;">${datasets[0]?.label || 'Data'}</div>
            </div>
        `;
    }

    renderBarChart(container) {
        const labels = this.data.labels || [];
        const datasets = this.data.datasets || [];
        const maxValue = Math.max(...datasets.flatMap(d => d.data));
        const colors = datasets[0]?.backgroundColor || ['#667eea'];
        
        container.innerHTML = `
            <div style="width: 100%; height: 300px; position: relative; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; background: white;">
                <div style="display: flex; align-items: flex-end; height: 200px; gap: 10px;">
                    ${labels.map((label, i) => {
                        const value = datasets[0]?.data[i] || 0;
                        const height = (value / maxValue) * 180;
                        const color = Array.isArray(colors) ? colors[i % colors.length] : colors;
                        return `
                            <div style="flex: 1; display: flex; flex-direction: column; align-items: center;">
                                <div style="height: ${height}px; width: 100%; background: ${color}; border-radius: 4px 4px 0 0; position: relative;">
                                    <div style="position: absolute; top: -20px; font-size: 11px; font-weight: 600; color: #374151;">${value}</div>
                                </div>
                                <div style="font-size: 11px; color: #6b7280; margin-top: 5px;">${label}</div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }

    renderDoughnutChart(container) {
        const data = this.data.datasets[0]?.data || [];
        const labels = this.data.labels || [];
        const colors = this.data.datasets[0]?.backgroundColor || ['#667eea'];
        const total = data.reduce((sum, val) => sum + val, 0);
        
        // Create simple pie chart using CSS
        const segments = data.map((value, i) => {
            const percentage = ((value / total) * 100).toFixed(1);
            const color = Array.isArray(colors) ? colors[i % colors.length] : colors;
            return `
                <div style="display: flex; align-items: center; margin-bottom: 8px;">
                    <div style="width: 20px; height: 20px; background: ${color}; border-radius: 50%; margin-right: 10px;"></div>
                    <div style="flex: 1;">
                        <div style="font-size: 13px; color: #374151; font-weight: 500;">${labels[i]}</div>
                        <div style="font-size: 11px; color: #6b7280;">${value} (${percentage}%)</div>
                    </div>
                </div>
            `;
        }).join('');
        
        const gradientStops = data.map((value, i) => {
            const percentage = (value / total) * 100;
            const color = Array.isArray(colors) ? colors[i % colors.length] : colors;
            const startAngle = i === 0 ? 0 : data.slice(0, i).reduce((sum, val) => sum + (val / total) * 100, 0);
            return `${color} ${startAngle}% ${startAngle + percentage}%`;
        }).join(', ');
        
        container.innerHTML = `
            <div style="width: 100%; height: 300px; position: relative; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; background: white;">
                <div style="display: flex; justify-content: center; align-items: center; margin-bottom: 20px;">
                    <div style="width: 120px; height: 120px; background: conic-gradient(${gradientStops}); border-radius: 50%;"></div>
                </div>
                <div>${segments}</div>
            </div>
        `;
    }

    destroy() {
        const container = document.getElementById(this.canvasId);
        if (container) {
            container.innerHTML = '';
        }
    }
}

// Global Chart replacement
window.Chart = UltraSimpleChart;
