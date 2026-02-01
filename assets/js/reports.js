function toCsv(rows){
const esc=(v)=>`"${String(v??"").replaceAll('"','""')}"`;
return rows.map(r=>r.map(esc).join(",")).join("\n");
}

document.addEventListener("DOMContentLoaded",()=>{requireAuth();
const sum=getSalesSummary();
const rev=document.getElementById("repRevenue");
const ord=document.getElementById("repOrders");
const aov=document.getElementById("repAov");
if(rev)rev.textContent=formatCurrency(sum.revenue);
if(ord)ord.textContent=String(sum.totalOrders);
const avg=sum.totalOrders?sum.revenue/sum.totalOrders:0;
if(aov)aov.textContent=formatCurrency(avg);

const body=document.getElementById("dailyBody");
if(body){
body.innerHTML=sum.daily.map(d=>`<tr><td>${d.day}</td><td>${formatCurrency(d.total)}</td></tr>`).join("") || `<tr><td colspan="2" class="notice">No data</td></tr>`;
}

// Handle export buttons
document.querySelectorAll(".dashboardActions button").forEach(btn=>btn.addEventListener("click",(e)=>{const text=e.target.textContent;if(text.includes("Export"))exportSalesReport();if(text.includes("Refresh"))location.reload();if(text.includes("Settings"))window.location.href="settings.html";}));

// Generate Report button
document.getElementById("generateReportBtn")?.addEventListener("click",()=>{generateDetailedReport();});

// Export PDF button
document.getElementById("exportPdfBtn")?.addEventListener("click",()=>{downloadPDFReport();});

// Export CSV button
document.getElementById("exportCsvBtn")?.addEventListener("click",()=>{exportSalesReport();});
});
