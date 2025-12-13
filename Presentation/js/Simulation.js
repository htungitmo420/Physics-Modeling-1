var container = document.getElementById("container");
var context = container.getContext("2d");

var velocity1_input = document.getElementById("velocity1_input");
var velocity2_input = document.getElementById("velocity2_input");
var collisionCountDisplay = document.getElementById("collision_count");

var collisionCount = 0;
var canvasWidth = 1400;
var floorY = 200; // Floor position

// Load sound effect
var hitSound = new Audio('sound/hit.mp3');
var soundPool = [];
var soundPoolSize = 10;
var currentSoundIndex = 0;

for (var i = 0; i < soundPoolSize; i++) {
    var sound = new Audio('sound/hit.mp3');
    sound.volume = 0.25;
    sound.playbackRate = 3.0;
    soundPool.push(sound);
}

function playHitSound() {
    soundPool[currentSoundIndex].currentTime = 0;
    soundPool[currentSoundIndex].play().catch(e => console.log('Audio play failed:', e));
    currentSoundIndex = (currentSoundIndex + 1) % soundPoolSize;
}

class Body {
    constructor(position, mass, velocity){
        this.position = position;
        this.color = 0;
        this.velocity = velocity;
        this.mass = mass;
        this.lastWallCollisionFrame = -100;
        this.lastObjectCollisionFrame = -100;
    }

    drawObject() {
        // Use logarithmic scale for size (smaller overall)
        this.size = 10 + Math.log10(this.mass) * 6;

        context.fillStyle = this.color;
        var x = this.position - this.size/2;
        var y = floorY - this.size;
        context.fillRect(x, y, this.size, this.size);
        
        // Draw border
        context.strokeStyle = "#000000";
        context.lineWidth = 1;
        context.strokeRect(x, y, this.size, this.size);
    }
    
    updatePosition(dt = 1) {
        this.position += this.velocity * dt;
    }
}

var frameCounter = 0;

function IsColliding(obj1, obj2){
    // Collision detection for squares (bounding box)
    var distance = Math.abs(obj1.position - obj2.position);
    var minDistance = (obj1.size + obj2.size) / 2;
    return distance < minDistance;
}

function OnElasticCollisionWithObject(obj1, obj2){
    if (IsColliding(obj1, obj2)){
        // Check if enough frames passed since last collision
        var frameSinceLastCollision = Math.min(
            frameCounter - obj1.lastObjectCollisionFrame,
            frameCounter - obj2.lastObjectCollisionFrame
        );
        
        if (frameSinceLastCollision > 2) {
            var v1 = obj1.velocity;
            var v2 = obj2.velocity;
            var m1 = obj1.mass;
            var m2 = obj2.mass;
            
            // Only collide if objects are moving towards each other
            if ((v1 - v2) * (obj1.position - obj2.position) < 0) {
                // Perfectly elastic collision formulas (1D)
                obj1.velocity = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2);
                obj2.velocity = ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2);
                
                // Count collision
                collisionCount++;

                playHitSound();
                
                // Record collision frame
                obj1.lastObjectCollisionFrame = frameCounter;
                obj2.lastObjectCollisionFrame = frameCounter;
            }
        }
        
        // Always separate if overlapping
        var totalSize = (obj1.size + obj2.size) / 2;
        var currentDistance = Math.abs(obj1.position - obj2.position);
        
        if (currentDistance < totalSize) {
            var overlap = totalSize - currentDistance + 2;
            
            if (obj1.position < obj2.position) {
                obj1.position -= overlap;
            } else {
                obj1.position += overlap;
            }
        }
        
        return true;
    }
    return false;
}

function OnInelasticCollisionWithObject(obj1, obj2){
    if (IsColliding(obj1, obj2)){
        var v1 = obj1.velocity;
        var v2 = obj2.velocity;
        obj1.position = obj2.position - (obj2.size + obj1.size) / 2;
        obj2.position = obj1.position + (obj1.size + obj2.size) / 2;

        obj1.velocity = (obj1.mass * v1 + obj2.mass * v2) / (obj1.mass + obj2.mass);
        obj2.velocity = (obj1.mass * v1 + obj2.mass * v2) / (obj1.mass + obj2.mass);
    }
}

// Only left wall for Galperin's billiard
function OnElasticCollisionWithLeftWall(obj){
    var wallThickness = 10;
    var leftEdge = obj.position - obj.size/2;
    
    // Check if hitting wall and moving towards it
    if (leftEdge <= wallThickness + 2 && obj.velocity < 0){
        var frameSinceLastCollision = frameCounter - obj.lastWallCollisionFrame;
        
        if (frameSinceLastCollision > 2) {
            // Reverse velocity
            obj.velocity = -obj.velocity;
            
            // Count collision with wall for object 1
            if (obj === obj1) {
                collisionCount++;
            }
            
            // Record collision frame
            obj.lastWallCollisionFrame = frameCounter;
            playHitSound();
        }
        
        // Fix position
        obj.position = wallThickness + obj.size/2 + 2;
        
        return true;
    }
    
    return false;
}

// Keep right wall for non-Galperin mode
function OnElasticCollisionWithRightWall(obj){
    if (obj.position + obj.size/2 >= canvasWidth) {
        obj.velocity = -obj.velocity;
        obj.position = canvasWidth - obj.size/2;
        return true;
    }
    return false;
}

function OnInelasticCollisionWithWall(obj){
    if (obj.position - obj.size/2 <= 10){
        obj.velocity = 0;
        obj.position = 10 + obj.size/2;
    }
    else if (obj.position + obj.size/2 >= canvasWidth) {
        obj.velocity = 0;
        obj.position = canvasWidth - obj.size/2;
    }
}

const obj1 = new Body(150, 1, 0);
const obj2 = new Body(400, 100, -2);

obj1.color = "#ff0000";
obj2.color = "#0000ff";

obj1.drawObject();
obj2.drawObject();

function resetSimulation() {
    collisionCount = 0;
    frameCounter = 0;
    collisionCountDisplay.textContent = collisionCount;
    obj1.position = 150;
    obj2.position = 400;
    obj1.velocity = 0;
    obj2.velocity = 0;
    obj1.lastWallCollisionFrame = -100;
    obj1.lastObjectCollisionFrame = -100;
    obj2.lastWallCollisionFrame = -100;
    obj2.lastObjectCollisionFrame = -100;
    velocity1_input.value = 0;
    velocity2_input.value = -2;
}

function updateScreen(){
    context.clearRect(0, 0, canvasWidth, 300);
    
    // Draw floor first
    context.fillStyle = "#8B4513";
    context.fillRect(0, floorY, canvasWidth, 100);
    
    // Draw left wall on top of floor
    context.fillStyle = "#8B4513";
    context.fillRect(0, 0, 10, 300);

    obj1.color = document.getElementById("color1_input").value;
    obj2.color = document.getElementById("color2_input").value;

    obj1.drawObject();
    obj2.drawObject();

    if (running){
        if (document.getElementById("elastic_check_box").checked == true){
            // Adaptive sub-stepping based on maximum velocity
            // Higher velocity = more sub-steps needed
            var maxVelocity = Math.max(Math.abs(obj1.velocity), Math.abs(obj2.velocity));
            var minSize = Math.min(obj1.size, obj2.size);
            
            // Calculate required sub-steps: velocity shouldn't move more than 20% of size per step
            var requiredSubSteps = Math.ceil(maxVelocity / (minSize * 0.2));
            var subSteps = Math.max(20, Math.min(requiredSubSteps, 500)); // Between 20 and 500
            
            var dt = 1.0 / subSteps;
            
            for (var i = 0; i < subSteps; i++) {
                frameCounter++;
                
                // Update positions first
                obj1.updatePosition(dt);
                obj2.updatePosition(dt);
                
                // Check wall collisions first (higher priority)
                OnElasticCollisionWithLeftWall(obj1);
                OnElasticCollisionWithLeftWall(obj2);
                
                // Then check object-object collision
                OnElasticCollisionWithObject(obj1, obj2);
            }

            // Objects can escape to the right
        }
        else {
            obj1.updatePosition();
            obj2.updatePosition();
            
            OnInelasticCollisionWithObject(obj1, obj2);
            OnInelasticCollisionWithWall(obj1);
            OnInelasticCollisionWithWall(obj2);
        }

        velocity1_input.value = obj1.velocity.toFixed(2);
        velocity2_input.value = obj2.velocity.toFixed(2);
        collisionCountDisplay.textContent = collisionCount;
    }
}

setInterval(updateScreen, 20);