function draw() {
    const canvas = document.getElementById("canvas");
    if (canvas.getContext) {
        const ctx = canvas.getContext("2d");
        
        // Configurar canvas más grande para todas las figuras
        canvas.width = 800;
        canvas.height = 600;
        
        // Limpiar canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // ========== FIGURA 1: Rectángulo Verde ==========
        ctx.fillStyle = "green";
        ctx.fillRect(10, 10, 100, 100);
        
        // ========== FIGURA 2: Triángulo Simple ==========
        ctx.beginPath();
        ctx.moveTo(75, 150);
        ctx.lineTo(100, 175);
        ctx.lineTo(100, 125);
        ctx.fillStyle = "blue";
        ctx.fill();
        
        // ========== FIGURA 3: Carita Feliz ==========
        ctx.beginPath();
        ctx.arc(200, 75, 50, 0, Math.PI * 2, true); // Círculo externo
        ctx.moveTo(235, 75);
        ctx.arc(200, 75, 35, 0, Math.PI, false); // Boca
        ctx.moveTo(190, 65);
        ctx.arc(185, 65, 5, 0, Math.PI * 2, true); // Ojo izquierdo
        ctx.moveTo(220, 65);
        ctx.arc(215, 65, 5, 0, Math.PI * 2, true); // Ojo derecho
        ctx.strokeStyle = "black";
        ctx.stroke();
        
        // ========== FIGURA 4: Triángulos Relleno y Contorneado ==========
        // Triángulo relleno
        ctx.beginPath();
        ctx.moveTo(300, 25);
        ctx.lineTo(380, 25);
        ctx.lineTo(300, 105);
        ctx.fillStyle = "red";
        ctx.fill();

        // Triángulo contorneado
        ctx.beginPath();
        ctx.moveTo(400, 125);
        ctx.lineTo(400, 45);
        ctx.lineTo(320, 125);
        ctx.closePath();
        ctx.strokeStyle = "purple";
        ctx.stroke();
        
        // ========== FIGURA 5: Arcos ==========
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 3; j++) {
                ctx.beginPath();
                const x = 450 + j * 50;
                const y = 25 + i * 50;
                const radius = 20;
                const startAngle = 0;
                const endAngle = Math.PI + (Math.PI * j) / 2;
                const counterclockwise = i % 2 !== 0;

                ctx.arc(x, y, radius, startAngle, endAngle, counterclockwise);

                if (i > 1) {
                    ctx.fillStyle = `rgb(${i * 60}, ${j * 80}, 100)`;
                    ctx.fill();
                } else {
                    ctx.strokeStyle = `rgb(${i * 60}, ${j * 80}, 100)`;
                    ctx.stroke();
                }
            }
        }
        
        // ========== FIGURA 6: Corazón (Curvas Cúbicas) ==========
        ctx.beginPath();
        ctx.moveTo(75, 200);
        ctx.bezierCurveTo(75, 197, 70, 185, 50, 185);
        ctx.bezierCurveTo(20, 185, 20, 222.5, 20, 222.5);
        ctx.bezierCurveTo(20, 240, 40, 262, 75, 280);
        ctx.bezierCurveTo(110, 262, 130, 240, 130, 222.5);
        ctx.bezierCurveTo(130, 222.5, 130, 185, 100, 185);
        ctx.bezierCurveTo(85, 185, 75, 197, 75, 200);
        ctx.fillStyle = "pink";
        ctx.fill();
        
        // ========== FIGURA 7: Rectángulos Redondeados ==========
        function roundedRect(ctx, x, y, width, height, radius) {
            ctx.beginPath();
            ctx.moveTo(x, y + radius);
            ctx.arcTo(x, y + height, x + radius, y + height, radius);
            ctx.arcTo(x + width, y + height, x + width, y + height - radius, radius);
            ctx.arcTo(x + width, y, x + width - radius, y, radius);
            ctx.arcTo(x, y, x, y + radius, radius);
            ctx.stroke();
        }
        
        ctx.strokeStyle = "brown";
        roundedRect(ctx, 200, 150, 150, 150, 15);
        roundedRect(ctx, 207, 157, 150, 150, 9);
        
        // ========== FIGURA 8: Cara Compleja ==========
        ctx.strokeStyle = "black";
        ctx.fillStyle = "lightblue";
        roundedRect(ctx, 253, 193, 49, 33, 10);
        roundedRect(ctx, 253, 259, 49, 16, 6);
        roundedRect(ctx, 335, 193, 49, 33, 10);
        roundedRect(ctx, 335, 259, 25, 49, 10);

        ctx.beginPath();
        ctx.arc(237, 237, 13, Math.PI / 7, -Math.PI / 7, false);
        ctx.lineTo(231, 237);
        ctx.fillStyle = "black";
        ctx.fill();

        // Puntos decorativos
        for (let i = 0; i < 8; i++) {
            ctx.fillRect(251 + i * 16, 215, 4, 4);
        }

        for (let i = 0; i < 6; i++) {
            ctx.fillRect(315, 231 + i * 16, 4, 4);
        }

        for (let i = 0; i < 8; i++) {
            ctx.fillRect(251 + i * 16, 279, 4, 4);
        }

        // Corazón pequeño
        ctx.beginPath();
        ctx.moveTo(283, 286);
        ctx.lineTo(283, 272);
        ctx.bezierCurveTo(283, 264, 289, 258, 297, 258);
        ctx.bezierCurveTo(305, 258, 311, 264, 311, 272);
        ctx.lineTo(311, 286);
        ctx.lineTo(306.333, 281.333);
        ctx.lineTo(301.666, 286);
        ctx.lineTo(297, 281.333);
        ctx.lineTo(292.333, 286);
        ctx.lineTo(287.666, 281.333);
        ctx.lineTo(283, 286);
        ctx.fillStyle = "red";
        ctx.fill();

        // Ojos
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.moveTo(291, 266);
        ctx.bezierCurveTo(288, 266, 287, 269, 287, 271);
        ctx.bezierCurveTo(287, 273, 288, 276, 291, 276);
        ctx.bezierCurveTo(294, 276, 295, 273, 295, 271);
        ctx.bezierCurveTo(295, 269, 294, 266, 291, 266);
        ctx.moveTo(303, 266);
        ctx.bezierCurveTo(300, 266, 299, 269, 299, 271);
        ctx.bezierCurveTo(299, 273, 300, 276, 303, 276);
        ctx.bezierCurveTo(306, 276, 307, 273, 307, 271);
        ctx.bezierCurveTo(307, 269, 306, 266, 303, 266);
        ctx.fill();

        // Pupilas
        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(301, 272, 2, 0, Math.PI * 2, true);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(289, 272, 2, 0, Math.PI * 2, true);
        ctx.fill();

        // ========== FIGURA 9: Path2D Ejemplos ==========
        const rectangle = new Path2D();
        rectangle.rect(500, 300, 100, 100);
        ctx.fillStyle = "orange";
        ctx.fill(rectangle);

        const circle = new Path2D();
        circle.arc(650, 350, 50, 0, 2 * Math.PI);
        ctx.fillStyle = "cyan";
        ctx.fill(circle);

        // SVG path
        const svgPath = new Path2D("M550 450 L600 400 L650 450 Z");
        ctx.fillStyle = "magenta";
        ctx.fill(svgPath);
        
        // ========== ETIQUETAS PARA IDENTIFICAR FIGURAS ==========
        ctx.fillStyle = "black";
        ctx.font = "12px Arial";
        
        ctx.fillText("1. Rectángulo", 10, 120);
        ctx.fillText("2. Triángulo", 75, 190);
        ctx.fillText("3. Carita Feliz", 160, 140);
        ctx.fillText("4. Triángulos", 300, 140);
        ctx.fillText("5. Arcos", 450, 140);
        ctx.fillText("6. Corazón", 50, 290);
        ctx.fillText("7. Rectángulos Redondeados", 200, 320);
        ctx.fillText("8. Cara Compleja", 250, 320);
        ctx.fillText("9. Path2D", 500, 420);
    }
}

// Llamar la función para dibujar
draw();