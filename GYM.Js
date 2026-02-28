function getAthletes() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const athletes = [
                { id: 1, user: "jUAn pErez", status: "inactive", points: 45 },
                { id: 2, user: "mArIa gArCiA", status: "active", points: 88 },
                { id: 3, user: "cArLoS rOdrIguEz", status: "inactive", points: 12 },
                { id: 4, user: "lUciA fErNAnDeZ", status: "active", points: 95 },
                { id: 5, user: "pAbLo mArTiN", status: "inactive", points: 30 }
            ];
            resolve(athletes);
        }, 1200);
    });
}


async function loadDashboard() {
    const container = document.getElementById("athletes-container");
    container.textContent = "Cargando atletas...";

    try {
        const data = await getAthletes();
        container.innerHTML = "";

    
        const athletesFormatted = data.map(athlete => {
            return {
                ...athlete,
                user: athlete.user.toUpperCase(),
                level: athlete.points > 50 ? "Elite" : "Amateur"
            };
        });

      
        athletesFormatted.forEach(athlete => {
            const card = document.createElement("div");

          
            card.style.border = "1px solid black";
            card.style.padding = "10px";
            card.style.marginBottom = "10px";

            if (athlete.status === "active") {
                card.style.backgroundColor = "lightgreen";
            }

            const name = document.createElement("h3");
            name.textContent = athlete.user;

            const points = document.createElement("p");
            points.textContent = "Puntos: " + athlete.points;

            const level = document.createElement("p");
            level.textContent = "Nivel: " + athlete.level;

            const status = document.createElement("p");
            status.textContent = "Estado: " + athlete.status;

            const button = document.createElement("button");
            button.textContent = "Comprar";

            button.onclick = () => {
                athlete.status = "active";
                status.textContent = "Estado: active";
                card.style.backgroundColor = "lightgreen";
            };

            card.appendChild(name);
            card.appendChild(points);
            card.appendChild(level);
            card.appendChild(status);
            card.appendChild(button);

            container.appendChild(card);
        });

    } catch (error) {
        container.textContent = "Error al cargar los datos";
        console.error(error);
    }
}

loadDashboard();