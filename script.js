// ============================================
// TURTLE GRAPHICS SIMULATOR
// Python Turtle style - HTML/CSS/JS
// ============================================

(function() {
    // Canvas setup
    const canvas = document.getElementById('turtleCanvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;
    
    // Turtle state
    let turtle = {
        x: canvas.width / 2,
        y: canvas.height / 2,
        angle: 0, // degrees, 0 = right, 90 = down
        penDown: true,
        penColor: '#ff6b6b',
        penSize: 2,
        bgColor: '#1a1a2e'
    };
    
    // Drawing history for undo/clear
    let drawingHistory = [];
    
    // Initialize
    function init() {
        drawBackground();
        drawTurtle();
        updateStatus();
    }
    
    function drawBackground() {
        ctx.fillStyle = turtle.bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // Draw grid lines (mathematical grid)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;
        for (let i = 0; i < canvas.width; i += 50) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, canvas.height);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(canvas.width, i);
            ctx.stroke();
        }
        // Draw center crosshair
        ctx.strokeStyle = 'rgba(255, 217, 61, 0.2)';
        ctx.beginPath();
        ctx.moveTo(canvas.width/2, 0);
        ctx.lineTo(canvas.width/2, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, canvas.height/2);
        ctx.lineTo(canvas.width, canvas.height/2);
        ctx.stroke();
    }
    
    function drawTurtle() {
        // Draw turtle cursor
        ctx.save();
        ctx.translate(turtle.x, turtle.y);
        ctx.rotate(turtle.angle * Math.PI / 180);
        
        // Turtle shape (triangle)
        ctx.beginPath();
        ctx.moveTo(15, 0);
        ctx.lineTo(-8, -8);
        ctx.lineTo(-8, 8);
        ctx.closePath();
        ctx.fillStyle = '#4ecdc4';
        ctx.fill();
        ctx.strokeStyle = '#ffd93d';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Eye
        ctx.beginPath();
        ctx.arc(8, -3, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.fill();
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(9, -3, 1, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    function saveState() {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        drawingHistory.push(imageData);
        if (drawingHistory.length > 50) drawingHistory.shift();
    }
    
    function restoreState() {
        if (drawingHistory.length > 0) {
            ctx.putImageData(drawingHistory.pop(), 0, 0);
            drawTurtle();
        } else {
            drawBackground();
            drawTurtle();
        }
        updateStatus();
    }
    
    function drawLine(toX, toY) {
        if (turtle.penDown) {
            ctx.beginPath();
            ctx.moveTo(turtle.x, turtle.y);
            ctx.lineTo(toX, toY);
            ctx.strokeStyle = turtle.penColor;
            ctx.lineWidth = turtle.penSize;
            ctx.lineCap = 'round';
            ctx.stroke();
        }
    }
    
    function moveForward(distance) {
        const rad = turtle.angle * Math.PI / 180;
        const newX = turtle.x + distance * Math.cos(rad);
        const newY = turtle.y + distance * Math.sin(rad);
        
        // Boundary check - wrap around or stop?
        if (newX >= 0 && newX <= canvas.width && newY >= 0 && newY <= canvas.height) {
            drawLine(newX, newY);
            turtle.x = newX;
            turtle.y = newY;
        }
        updateStatus();
        drawBackground();
        drawTurtle();
    }
    
    function moveBackward(distance) {
        moveForward(-distance);
    }
    
    function turnRight(degrees) {
        turtle.angle += degrees;
        updateStatus();
        drawBackground();
        drawTurtle();
    }
    
    function turnLeft(degrees) {
        turtle.angle -= degrees;
        updateStatus();
        drawBackground();
        drawTurtle();
    }
    
    function clearCanvas() {
        drawBackground();
        drawTurtle();
        updateStatus();
    }
    
    function resetTurtle() {
        turtle.x = canvas.width / 2;
        turtle.y = canvas.height / 2;
        turtle.angle = 0;
        turtle.penDown = true;
        clearCanvas();
        updateStatus();
    }
    
    function updateStatus() {
        document.getElementById('posX').textContent = Math.round(turtle.x);
        document.getElementById('posY').textContent = Math.round(turtle.y);
        document.getElementById('heading').textContent = Math.round(turtle.angle);
        document.getElementById('penStatus').textContent = turtle.penDown ? 'DOWN' : 'UP';
        document.getElementById('penSizeVal').textContent = turtle.penSize;
    }
    
    // ============================================
    // MATHEMATICAL PATTERNS
    // ============================================
    
    function drawSquare(side = 100) {
        for (let i = 0; i < 4; i++) {
            moveForward(side);
            turnRight(90);
        }
    }
    
    function drawCircle(radius = 50) {
        const steps = 36;
        const angle = 360 / steps;
        for (let i = 0; i < steps; i++) {
            moveForward(2 * Math.PI * radius / steps);
            turnRight(angle);
        }
    }
    
    function drawStar(points = 5, outerRadius = 80, innerRadius = 35) {
        const angleStep = 180 / points;
        let currentAngle = turtle.angle;
        
        for (let i = 0; i < points * 2; i++) {
            const radius = (i % 2 === 0) ? outerRadius : innerRadius;
            const rad = (currentAngle * Math.PI / 180);
            const newX = turtle.x + radius * Math.cos(rad);
            const newY = turtle.y + radius * Math.sin(rad);
            
            if (turtle.penDown) {
                ctx.beginPath();
                ctx.moveTo(turtle.x, turtle.y);
                ctx.lineTo(newX, newY);
                ctx.strokeStyle = turtle.penColor;
                ctx.lineWidth = turtle.penSize;
                ctx.stroke();
            }
            turtle.x = newX;
            turtle.y = newY;
            currentAngle += angleStep;
        }
        drawBackground();
        drawTurtle();
        updateStatus();
    }
    
    function drawSpiral(turns = 10, step = 5, angle = 20) {
        let distance = step;
        for (let i = 0; i < turns * 36; i++) {
            moveForward(distance);
            turnRight(angle);
            distance += 0.5;
            if (distance > 30) distance = 5;
        }
    }
    
    function drawPolygon(sides = 6, sideLength = 70) {
        const angle = 360 / sides;
        for (let i = 0; i < sides; i++) {
            moveForward(sideLength);
            turnRight(angle);
        }
    }
    
    function drawFlower(petals = 8, radius = 60) {
        const angleStep = 360 / petals;
        const originalX = turtle.x;
        const originalY = turtle.y;
        
        for (let i = 0; i < petals; i++) {
            turtle.x = originalX;
            turtle.y = originalY;
            drawCircle(radius);
            turnRight(angleStep);
        }
        drawBackground();
        drawTurtle();
        updateStatus();
    }
    
    function drawSnowflake(arms = 6, length = 80) {
        for (let i = 0; i < arms; i++) {
            moveForward(length);
            moveBackward(length);
            turnRight(360 / arms);
        }
    }
    
    function drawMandala(iterations = 12, radius = 100) {
        const originalX = turtle.x;
        const originalY = turtle.y;
        
        for (let i = 0; i < iterations; i++) {
            turtle.x = originalX + radius * Math.cos(i * 2 * Math.PI / iterations);
            turtle.y = originalY + radius * Math.sin(i * 2 * Math.PI / iterations);
            drawCircle(30);
        }
        turtle.x = originalX;
        turtle.y = originalY;
        drawBackground();
        drawTurtle();
        updateStatus();
    }
    
    // ============================================
    // PYTHON CODE PARSER
    // ============================================
    
    function runPythonCode(code) {
        const commands = code.toLowerCase().split('\n');
        
        for (let cmd of commands) {
            cmd = cmd.trim();
            if (cmd === '') continue;
            
            const parts = cmd.split(' ');
            const command = parts[0];
            const value = parseInt(parts[1]);
            
            switch(command) {
                case 'fd':
                case 'forward':
                    if (!isNaN(value)) moveForward(value);
                    break;
                case 'bk':
                case 'back':
                case 'backward':
                    if (!isNaN(value)) moveBackward(value);
                    break;
                case 'rt':
                case 'right':
                    if (!isNaN(value)) turnRight(value);
                    break;
                case 'lt':
                case 'left':
                    if (!isNaN(value)) turnLeft(value);
                    break;
                case 'pu':
                case 'penup':
                    turtle.penDown = false;
                    updateStatus();
                    break;
                case 'pd':
                case 'pendown':
                    turtle.penDown = true;
                    updateStatus();
                    break;
                case 'color':
                    if (parts[1]) {
                        turtle.penColor = parts[1];
                        updateStatus();
                    }
                    break;
                case 'circle':
                    drawCircle(value || 50);
                    break;
                case 'square':
                    drawSquare(value || 100);
                    break;
            }
        }
        drawBackground();
        drawTurtle();
    }
    
    // ============================================
    // EVENT LISTENERS
    // ============================================
    
    // Command buttons
    document.querySelectorAll('.cmd-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const cmd = btn.dataset.cmd;
            const match = cmd.match(/([a-z]+)(\d+)/);
            if (match) {
                const action = match[1];
                const value = parseInt(match[2]);
                
                switch(action) {
                    case 'fd': moveForward(value); break;
                    case 'bk': moveBackward(value); break;
                    case 'rt': turnRight(value); break;
                    case 'lt': turnLeft(value); break;
                }
            }
        });
    });
    
    // Pattern buttons
    document.querySelectorAll('.pattern-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const pattern = btn.dataset.pattern;
            switch(pattern) {
                case 'square': drawSquare(80); break;
                case 'circle': drawCircle(60); break;
                case 'star': drawStar(5, 80, 35); break;
                case 'spiral': drawSpiral(8, 8, 25); break;
                case 'polygon': drawPolygon(6, 65); break;
                case 'flower': drawFlower(8, 55); break;
                case 'snowflake': drawSnowflake(6, 70); break;
                case 'mandala': drawMandala(12, 90); break;
            }
        });
    });
    
    // Color controls
    document.getElementById('penColor').addEventListener('change', (e) => {
        turtle.penColor = e.target.value;
    });
    
    document.getElementById('bgColor').addEventListener('change', (e) => {
        turtle.bgColor = e.target.value;
        drawBackground();
        drawTurtle();
    });
    
    document.getElementById('penSize').addEventListener('change', (e) => {
        turtle.penSize = parseInt(e.target.value);
        document.getElementById('penSizeVal').textContent = turtle.penSize;
    });
    
    document.getElementById('penUpBtn').addEventListener('click', () => {
        turtle.penDown = false;
        updateStatus();
    });
    
    document.getElementById('penDownBtn').addEventListener('click', () => {
        turtle.penDown = true;
        updateStatus();
    });
    
    document.getElementById('clearBtn').addEventListener('click', () => {
        clearCanvas();
    });
    
    document.getElementById('resetTurtleBtn').addEventListener('click', () => {
        resetTurtle();
    });
    
    document.getElementById('runCodeBtn').addEventListener('click', () => {
        const code = document.getElementById('pythonCode').value;
        runPythonCode(code);
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case 'ArrowUp': moveForward(20); break;
            case 'ArrowDown': moveBackward(20); break;
            case 'ArrowLeft': turnLeft(15); break;
            case 'ArrowRight': turnRight(15); break;
            case ' ': 
                e.preventDefault();
                turtle.penDown = !turtle.penDown;
                updateStatus();
                break;
            case 'c':
                clearCanvas();
                break;
            case 'r':
                resetTurtle();
                break;
        }
    });
    
    // Initialize
    init();
    
    // Example Python code in textarea
    document.getElementById('pythonCode').value = `# Python Turtle Style Commands
# Try these examples:

# Draw a square
fd 100
rt 90
fd 100
rt 90
fd 100
rt 90
fd 100

# Draw a star pattern
fd 150
rt 144
fd 150
rt 144
fd 150
rt 144
fd 150
rt 144
fd 150`;
    
})();