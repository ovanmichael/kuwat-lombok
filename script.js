console.log("Website Kuwat Lombok aktif");
const apiUrl = "https://sheetdb.io/api/v1/50wgxd4mnth0v";

fetch(apiUrl)
.then(response => response.json())
.then(data => {

let table = document.getElementById("priceTable");

data.forEach(item => {

let status = "";

if(Number(item.HariIni) > Number(item.Kemarin))
{
    status = "▲ Naik";
}
else if(Number(item.HariIni) < Number(item.Kemarin))
{
    status = "▼ Turun";
}
else
{
    status = "● Stabil";
}

let statusClass = "";
if(Number(item.HariIni) > Number(item.Kemarin))
{
    status = "▲ Naik";
    statusClass = "up";
}
else if(Number(item.HariIni) < Number(item.Kemarin))
{
    status = "▼ Turun";
    statusClass = "down";
}
else
{
    status = "● Stabil";
    statusClass = "stable";
}

table.innerHTML += `
<tr>
<td>${item.Produk}</td>
<td>${item.HariIni}</td>
<td>${item.Kemarin}</td>
<td class="${statusClass}">
${status}
</tr>
`;

});

});