let messageContainer = document.getElementById("messageContainer");
let canvasContainer = document.getElementById("canvasContainer");

chatters = {};

var Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    Bodies = Matter.Bodies,
    Composite = Matter.Composite;
    Common = Matter.Common;
    Mouse = Matter.Mouse;
    MouseConstraint = Matter.MouseConstraint;
    Events = Matter.Events;

var engine = Engine.create();

var render = Render.create({
    element: canvasContainer,
    engine: engine,
    options: {
        width: window.innerWidth,
        height: window.innerHeight,
        background: "transparent",
        wireframes: false,
        showAngleIndicator: false
    }
});

if (SHOW_WALLS == true) {
    var leftWall = Bodies.rectangle(0, 0, WALL_THICKNESS, window.innerHeight + WALL_BONUS_HEIGHT, {isStatic: true, restitution: WALL_BOUNCINESS});
    var rightWall = Bodies.rectangle(window.innerWidth, 0, WALL_THICKNESS, window.innerHeight + WALL_BONUS_HEIGHT, {isStatic: true, restitution: WALL_BOUNCINESS});
} else {
    var leftWall = Bodies.rectangle(0 - WALL_THICKNESS / 2, 0, WALL_THICKNESS, window.innerHeight + WALL_BONUS_HEIGHT, {isStatic: true, restitution: WALL_BOUNCINESS});
    var rightWall = Bodies.rectangle(window.innerWidth + WALL_THICKNESS / 2, 0, WALL_THICKNESS, window.innerHeight + WALL_BONUS_HEIGHT, {isStatic: true, restitution: WALL_BOUNCINESS});
}

if (SHOW_FLOOR == true) {
    var ground = Bodies.rectangle(window.innerWidth / 2, window.innerHeight, window.innerWidth, FLOOR_THICKNESS, {isStatic: true});
} else {
    var ground = Bodies.rectangle(window.innerWidth / 2, window.innerHeight + FLOOR_THICKNESS / 2 - 8, window.innerWidth, FLOOR_THICKNESS, {isStatic: true});
}


Composite.add(engine.world, [ground, leftWall, rightWall]);

Render.run(render);

var runner = Runner.create();

Runner.run(runner, engine);

var mouse = Mouse.create(render.canvas),
    mouseConstraint = MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: {
            stiffness: 0.2,
            render: { visible: false }
        }
    });

Composite.add(engine.world, mouseConstraint);
render.mouse = mouse;
    

Events.on(engine, 'afterUpdate', function() {
    let messages = Array.from(messageContainer.children);
    messages.forEach(message => {
        let object = Composite.get(engine.world, chatters[message.id], "body");
        message.style.left = object.position.x + "px";
        message.style.top = (object.position.y - message.offsetHeight - object.circleRadius) + "px";
    });
})

const client = new StreamerbotClient();

client.on('Twitch.ChatMessage', ({ event, data }) => {
    if (data.user.name in chatters == false) {
        var newCircle = Bodies.circle(Common.random(0 + SPAWN_BUFFER, window.innerWidth - SPAWN_BUFFER), SPAWN_HEIGHT, Common.random(CIRCLE_MIN, CIRCLE_MAX), {restitution: WALL_BOUNCINESS})
        newCircle.render.fillStyle = data.user.color;
        chatters[data.user.name] = newCircle.id;
        Composite.add(engine.world, newCircle)
        var forceVector = Matter.Vector.create(Common.random(-MAX_X_SPEED, MAX_X_SPEED), 0);
        Matter.Body.setVelocity(newCircle, forceVector);
    } else {
        var object = Composite.get(engine.world, chatters[data.user.name], "body")
        var forceVector = Matter.Vector.create(Common.random(-MAX_X_SPEED, MAX_X_SPEED), Common.random(-MIN_Y_SPEED, -MAX_Y_SPEED));
        Matter.Body.setVelocity(object, forceVector);
    };

    let previousMessage = document.getElementById(data.user.name);
    if (previousMessage != null) {
        previousMessage.remove();
    }
    let messageText = document.createElement("p");
    messageText.innerHTML = data.text;
    messageText.id = data.user.name;
    messageContainer.appendChild(messageText);
    messageText.style.transform = "translate(-50%, 0)"


    let messageLength = data.text.split(" ").length;
    setTimeout(function() {
    messageText.remove();
    }, STATIC_DELAY * 1000 + messageLength * VARIABLE_DELAY * 1000);
})