	const ASSETS = 5;
    
    const preloadRoom = {
        percent:ASSETS,
		init(){
			console.log('preload.init');
		},
		update(time){
            let progress = ASSETS;
            if (tankWin.enabled){
                progress--;
            }
            if (tankFail.enabled){
                progress--;
            }
			if (sprites.enabled){
                progress--;
            }
            if (bullets.enabled){
                progress--;
            }
            if (tankLive.enabled){
                progress--;
            }
            this.percent = progress;
            
            if (this.percent==0){
                swapRoom(introRoom);
            }
		},
		draw(){
            
            let percent = (ASSETS - this.percent) / ASSETS;
            clearBoard();
            board.fillStyle = "#554643";
            board.fillRect(0, 40, 1280, 40);

            board.fillStyle = "#00ff00";
            board.fillRect(0, 40, 1280 * percent, 40);

            board.fillStyle = "#fff";
            board.font = "20px Arial";
            board.textAlign = "center";
            board.fillText(`Cargando ${Math.floor(percent*100)}%`, 100, 100);
		}
	};