document.addEventListener("DOMContentLoaded",()=>{requireAuth();
const perfCtx=document.getElementById("monthlyPerformanceChart");
if(perfCtx){new Chart(perfCtx,{type:"line",data:{labels:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],datasets:[{label:"Revenue",data:[120,135,128,142,155,168,175,182,190,198,210,225],borderColor:"#2f66d6",backgroundColor:"rgba(47,102,214,0.1)",fill:true,tension:0.3}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true,ticks:{callback:v=>"$"+v+"K"}}},plugins:{legend:{display:false}}}});}
});
