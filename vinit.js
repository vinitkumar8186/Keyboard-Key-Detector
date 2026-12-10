
const insert = document.getElementById('insert');

window.addEventListener('keydown', (e) => {

    insert.innerHTML = `
        <div class="color">
            <table border="1" cellpadding="10">
                <tr>
                    <th>Key</th>
                    <th>Key Code</th>
                    <th>Code</th>
                </tr>

                <tr>
                    <td>${e.key === " " ? "Space" : e.key}</td>
                    <td>${e.key.charCodeAt(0)}</td>
                    <td>${e.code}</td>
                </tr>
            </table>
        </div>
    `;

});
