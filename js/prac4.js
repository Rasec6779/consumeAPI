function buscar() {
    const albumId = document.getElementById('albumId').value;
    const resultado = document.getElementById('resultado');
    resultado.textContent = "Cargando...";

    fetch('https://jsonplaceholder.typicode.com/photos?albumId=' + albumId)
        .then(respuesta => respuesta.json())
        .then(fotos => mostrarFotos(fotos))
        .catch(error => {
            resultado.textContent = 'Error al consultar el servicio web.';
            console.error(error);
        });
}

function mostrarFotos(fotos) {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = "";

    if (fotos.length === 0) {
        resultado.textContent = "No se encontraron fotografías para ese álbum.";
        return;
    }

    fotos.forEach(foto => {
        const fila = document.createElement("div");
        fila.className = "d-flex align-items-center border-bottom py-3";

        const img = document.createElement("img");
        img.src = foto.url;
        img.alt = foto.title;
        img.width = 150;
        img.height = 150;
        img.className = "rounded me-4";

        const info = document.createElement("div");

        const titulo = document.createElement("h5");
        titulo.textContent = "Foto " + foto.id;

        const ids = document.createElement("p");
        ids.className = "text-secondary mb-1";
        ids.textContent = "Album ID: " + foto.albumId + " · Foto ID: " + foto.id;

        const desc = document.createElement("p");
        desc.className = "mb-0";
        desc.textContent = foto.title;

        info.appendChild(titulo);
        info.appendChild(ids);
        info.appendChild(desc);

        fila.appendChild(img);
        fila.appendChild(info);
        resultado.appendChild(fila);
    });
}

document.addEventListener('DOMContentLoaded', buscar);