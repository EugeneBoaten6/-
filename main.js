const config = {
    type: Phaser.AUTO,
    width: 900,
    height: 500,
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 900 },
            debug: false
        }
    },
    scene: { preload, create, update }
};

let player, cursors, score = 0, scoreText, platforms, enemies;

new Phaser.Game(config);

function preload() {
    this.load.image("ground", "https://i.imgur.com/3Ucz4sI.png");
    this.load.image("sky", "https://i.imgur.com/8xzoYd8.png");
    this.load.image("star", "https://i.imgur.com/o8P4G8U.png");

    this.load.spritesheet("hero",
        "https://i.imgur.com/1WbXg1n.png",
        { frameWidth: 32, frameHeight: 32 }
    );

    this.load.spritesheet("goomba",
        "https://i.imgur.com/9V8Fzcl.png",
        { frameWidth: 32, frameHeight: 32 }
    );
}

function create() {
    this.add.image(450, 250, "sky");

    platforms = this.physics.add.staticGroup();
    platforms.create(450, 480, "ground").setScale(2).refreshBody();
    platforms.create(600, 350, "ground");
    platforms.create(200, 250, "ground");
    platforms.create(750, 150, "ground");

    player = this.physics.add.sprite(100, 350, "hero");
    player.setBounce(0.2);
    player.setCollideWorldBounds(true);

    this.anims.create({
        key: "left",
        frames: this.anims.generateFrameNumbers("hero", { start: 0, end: 3 }),
        frameRate: 10,
        repeat: -1
    });
    this.anims.create({
        key: "turn",
        frames: [{ key: "hero", frame: 4 }],
        frameRate: 20
    });
    this.anims.create({
        key: "right",
        frames: this.anims.generateFrameNumbers("hero", { start: 5, end: 8 }),
        frameRate: 10,
        repeat: -1
    });

    cursors = this.input.keyboard.createCursorKeys();
    this.physics.add.collider(player, platforms);

    enemies = this.physics.add.group();
    enemies.create(700, 100, "goomba");
    enemies.create(300, 200, "goomba");
    enemies.children.iterate(e => {
        e.setBounce(1);
        e.setVelocityX(100);
        e.setCollideWorldBounds(true);
    });
    this.physics.add.collider(enemies, platforms);
    this.physics.add.collider(player, enemies, hitEnemy, null, this);

    stars = this.physics.add.group({
        key: "star",
        repeat: 10,
        setXY: { x: 12, y: 0, stepX: 80 }
    });

    this.physics.add.collider(stars, platforms);
    this.physics.add.overlap(player, stars, collectStar, null, this);

    scoreText = this.add.text(16, 16, "Score: 0", {
        fontSize: "24px",
        fill: "#fff"
    });
}

function update() {
    if (cursors.left.isDown) {
        player.setVelocityX(-160);
        player.anims.play("left", true);
    }
    else if (cursors.right.isDown) {
        player.setVelocityX(160);
        player.anims.play("right", true);
    }
    else {
        player.setVelocityX(0);
        player.anims.play("turn");
    }

    if (cursors.up.isDown && player.body.touching.down)
        player.setVelocityY(-500);
}

function collectStar(player, star) {
    star.disableBody(true, true);
    score += 10;
    scoreText.setText("Score: " + score);
}

function hitEnemy(player, enemy) {
    this.scene.restart();
    score = 0;
}
