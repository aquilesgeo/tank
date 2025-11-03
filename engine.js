	const engine_version = 0.01;

	let currentRoom = null;

	var board = document.getElementById('board').getContext('2d');
	var keys = {};

	document.addEventListener("keydown", (e) => {		
		keys[e.code] = true;
	});

	document.addEventListener("keyup", (e) => {		
		keys[e.code] = false;
	});
 
	function isColliding(bx, by, bw, bh, x, y, w, h) {
		return (
			bx < x + w &&
			bx + bw > x &&
			by < y + h &&
			by + bh > y
		);
	}

	function Sprite(canvas, url, h){
		this.canvas = canvas;
		this.h = h;
		this.enabled = false;
		this.img = new Image();
		this.img.onload = ()=>{
			this.width = this.img.width;
			this.height = this.img.height;
			this.enabled = true;
		};
		this.img.src = url;
		
		this.drawSprite = (i, x, y)=>{
			if (!this.enabled){
				return;
			}
			
			canvas.drawImage(this.img, 0, i*this.h, this.width, this.h, x, y, this.width, this.h);
		};
	}
	
	function mainLoop(time){
		
		currentRoom.update(time);
		currentRoom.draw();
		requestAnimationFrame(mainLoop);
	}
	
	function swapRoom(room){
		currentRoom = room;
		currentRoom.init();
	}

	function startGame(room){
		swapRoom(room);
		requestAnimationFrame(mainLoop);
	}

	function clearBoard(){
		board.clearRect(0, 0, 1280, 800);
	}