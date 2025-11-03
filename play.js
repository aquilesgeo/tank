	const delta = [{x:0,y:-5},{x:5,y:0},{x:0,y:5},{x:-5,y:0}];	

	const playRoom = {
		direccion : 0,
		tankTime : 0,
		bulletTime : 0,
		running:false,
		lives:3,
		init(){
			this.direccion = 0;
			tank = {x:640, y:360, bullets: BLOCKSNUM, status: TankStatus.PLAYING};
			lives = 3;
			score = 0;
			generateBlocks();
		},
		update(time){
			if (time-this.tankTime>100){
				if (keys['ArrowLeft']){
					if (this.direccion==0){
						this.direccion = 3;
					}else{
						this.direccion--;
					}
					keys['ArrowLeft'] = false;
				}
				if (keys['ArrowRight']){
					if (this.direccion==3){
						this.direccion = 0;
					}else{
						this.direccion++;
					}
					keys['ArrowRight'] = false;
				}
				if (keys['ArrowUp']){
					this.running = true;
				}
				if (keys['ArrowDown']){
					this.running = false;
				}
				if (keys['Space']){
					if (!bullet.status){
						bullet.x = tank.x + 8;
						bullet.y = tank.y + 8;
						bullet.direccion = this.direccion;
						bullet.dx = delta[this.direccion].x;
						bullet.dy = delta[this.direccion].y;
						bullet.status = true;
					}
				}
				if (keys['Escape']){
					swapRoom(introRoom);
					keys['Escape'] = false;
				}
				if (this.running){
					let nx = tank.x + delta[this.direccion].x;
					let ny = tank.y + delta[this.direccion].y;
					if (nx>10 && nx <1238 && ny>10 && ny<758){
						tank.x = nx;
						tank.y = ny;
					}else{
						this.running = false;
					}
					for(let i=0;i<BLOCKSNUM;i++){
						if (blocks[i].status && isColliding(tank.x, tank.y, 32, 32, blocks[i].x, blocks[i].y, 32, 32)){
							this.direccion = 0;
							tank = {x:640, y:360};
							this.running = false;
							blocks[i].status = false;
							if (this.lives===1){
								tank.status = TankStatus.LOST;
								swapRoom(scoreRoom);								
								return;		// Break the game
							}else{
								this.lives--;
							}
						}
					}
				}
				this.tankTime = time;
			}
			if (time - this.bulletTime>10){
				if (bullet.status){
					let nx = bullet.x + bullet.dx;
					let ny = bullet.y + bullet.dy;
					if (nx>10 && nx <1254 && ny>10 && ny<774){
						bullet.x = nx;
						bullet.y = ny;
					}else{
						bullet.status = false;
					}
					// Validate if the bullet collision with the blocks
					for(let i=0;i<BLOCKSNUM;i++){
						if (blocks[i].status && isColliding(bullet.x, bullet.y, 16, 16, blocks[i].x, blocks[i].y, 32, 32)){
							bullet.status = false;
							blocks[i].status = false;
							tank.bullets--;
							console.log(tank);
							score+=100;
							if (tank.bullets==0){
								tank.status = TankStatus.WIN;
								swapRoom(scoreRoom);
								return;		// Break the game
							}
						}
					}
				}
				this.bulletTime = time;
			}
		},
		draw(){
			clearBoard();

			board.fillStyle = "#00ff00";
			board.font = "12px petaksquare";
			board.textAlign = "left";

			board.fillText(`Score : ${score}`, 10, 10);
			for(let i=0;i<this.lives;i++){
				tankLive.drawSprite(0, i*14+200, 0);
			}
		
			sprites.drawSprite(Sprites.TANK + this.direccion, tank.x, tank.y);
			if (bullet.status){
				bullets.drawSprite(bullet.direccion, bullet.x, bullet.y);
			}

			for(let i=0;i<BLOCKSNUM;i++){
				if (blocks[i].status){
					sprites.drawSprite(Sprites.BLOCK, blocks[i].x, blocks[i].y);
				}
			}
		}
	};