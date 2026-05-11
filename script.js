document.addEventListener("DOMContentLoaded", () => {

    const layers =
        document.querySelectorAll(".cnn-layer");

    const startBtn =
        document.getElementById("startBtn");

    const cnnSection =
        document.getElementById("cnnSection");

    const cnnFlow =
        document.querySelector(".cnn-flow");

    const simulationStatus =
        document.getElementById("simulationStatus");

    let currentLayer = 0;

    let simulationRunning = false;

    let interval;

    function resetLayers() {

        layers.forEach(layer => {

            layer.classList.remove(
                "active-layer"
            );

        });

    }

    function activateLayer(index) {

        resetLayers();

        layers[index].classList.add(
            "active-layer"
        );

        layers[index].scrollIntoView({

            behavior: "smooth",

            inline: "center",

            block: "nearest"

        });

    }

    function stopSimulation() {

        simulationRunning = false;

        simulationStatus.innerText =
            "Status: Simulasi selesai";

        startBtn.innerText =
            "Mulai Simulasi Lagi";

        startBtn.style.opacity =
            "1";

        currentLayer = 0;

        resetLayers();

        cnnFlow.scrollTo({

            left: 0,

            behavior: "smooth"

        });

    }

    function startSimulation() {

        if (simulationRunning) return;

        simulationRunning = true;

        currentLayer = 0;

        simulationStatus.innerText =
            "Status: Simulasi sedang berjalan";

        cnnSection.scrollIntoView({

            behavior: "smooth"

        });

        startBtn.innerText =
            "Simulasi Berjalan";

        startBtn.style.opacity =
            "0.8";

        activateLayer(currentLayer);

        interval = setInterval(() => {

            currentLayer++;

            if (currentLayer >= layers.length) {

                clearInterval(interval);

                setTimeout(() => {

                    stopSimulation();

                }, 2000);

                return;

            }

            activateLayer(currentLayer);

        }, 1800);

    }

    startBtn.addEventListener(
        "click",
        startSimulation
    );

});