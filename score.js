	const scoreRoom = {
		init(){
			
		},
		update(time){
			if (keys['Enter']){
				swapRoom(playRoom);
				keys['Enter'] = false;
			}
		},
		draw(){
			clearBoard();
			if (tank.status===TankStatus.LOST){
				tankFail.drawSprite(0, 540, 100);
			} else {
				tankWin.drawSprite(0, 540, 100);
			}

			board.fillStyle = "#ccc";
			board.font = "30px petaksquare";
			board.textAlign = "center";
			board.fillText('TANQUES',640,350);

			board.fillStyle = "#00ff00";
			board.font = "20px petaksquare";
			board.textAlign = "left";

			board.fillText(`Score : ${score}`, 500 ,580);

			board.fillText('Enter para comenzar', 500 ,680);

		}
	};