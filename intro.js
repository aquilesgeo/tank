	const introRoom = {
		x:10,
		tankTimer : 0,
		init(){
			console.log('intro.init');
		},
		update(time){
			if (keys['Enter']){
				swapRoom(playRoom);
				keys['Enter'] = false;
			}
			
			if ((time - this.tankTimer)>100){
				this.x+= 20;
				if (this.x>=1238){
					this.x = 10;
				}
				this.tankTimer = time;
			}
		},
		draw(){
			clearBoard();
			tankWin.drawSprite(0, 540, 100);
			board.fillStyle = "#ccc";
			board.font = "30px petaksquare";
			board.textAlign = "center";
			board.fillText('TANQUES',640,350);

			board.fillStyle = "#00ff00";
			board.font = "20px petaksquare";
			board.textAlign = "left";
			board.fillText('Fecla Arriba avanzar',500,500);
			board.fillText('Fecla Derecha girar a la derecha',500,540);
			board.fillText('Fecla Derecha girar a la izquierda',500,580);
			board.fillText('Espacio para disparar',500,620);

			board.fillText('Enter para comenzar',500,680);

			sprites.drawSprite(Sprites.TANK + 1, this.x, 400);
		}
	};