class Cell {
   constructor(isclose,bombis,around,flag){
    this.isclose = isclose
    this.bombis = bombis
    this.around = around
    this.flag = flag
   }
}
export class Board {
    createBoard(width,cof){
        let board = []
        const playercof = cof
        const S = width * width
        let bombs = Math.floor(S * playercof)
        const bombtoret = bombs
        for(let i = 0; i < S; i++){
            board.push(new Cell(true,false,null,false))
        }
        while(bombs > 0){
            const i = Math.floor(Math.random() * board.length)
            if(board[i].bombis == false){
                board[i].bombis = true
                bombs -= 1
            }
        }

        // считаем сколько бомб вокруг каждой клетки =)

        const height = board.length / width
        for(let i = 0; i < board.length; i++){
            if(board[i].bombis == false){
                let bombsaroundcell = 0

                const row = Math.floor(i / width)
                const col = i % width

                for (let r = row - 1; r <= row + 1; r++) {
                    for (let c = col - 1; c <= col + 1; c++) {
                        if (r >= 0 && r < height && c >= 0 && c < width) {
                            const neighborIndex = r * width + c;
                            if (board[neighborIndex].bombis === true) {
                                bombsaroundcell += 1;
                            }
                        }
                    }
                }
                if(bombsaroundcell != 0){
                    board[i].around = bombsaroundcell
                }
            }
        }

        // расчитыаем сколько время дается игроку
        
        const time = Math.floor(width * width * cof * (bombtoret / (width * width) + 1)) * 4


        // выводим результат

        return [board,bombtoret,time]
    }


    lose(audioRef, setexplore,setgameover){
        const audio = audioRef.current
        audio.currentTime = 0
        audio.play().catch(error => {
            console.log(error)
        })
        setexplore(true)
        setgameover(0)
    }

    checkBombs(newbombs,newboard,setgameover,setexplore,audioRef,winRef){
        if(newbombs == 0){
            for(let i = 0; i < newboard.length; i++){
                if(newboard[i].bombis === true && newboard[i].flag === false){
                    this.lose(audioRef,setexplore,setgameover)
                    return
                }
            }
            const audio = winRef.current
            audio.currentTime = 0
            audio.volume = 0.19
            audio.play().catch(error => {
                console.log(error)
            })
            setgameover(2)
        }
    }

    stayFlag(bombs,i,gameover,board,setbombs,setboard,setgameover,setexplore,audioRef,winRef){
        if(gameover == 1){
            const copyboard = board.map(cell => ({ ...cell }))
            if(copyboard[i].isclose == true && bombs > 0){
                copyboard[i].flag = true
                const copybombs = bombs - 1
                setbombs(copybombs)
                setboard(copyboard)
                this.checkBombs(copybombs,copyboard,setgameover,setexplore,audioRef,winRef)
            }
            
            
        }
    }

    openCell(width,isclose,bombis,flag,index,gameover,board,setboard,audioRef,setgameover,setexplore){
            if (!isclose || flag || gameover == 0 || gameover == 2) return;
        if(bombis){
            this.lose(audioRef,setexplore,setgameover)
        }

        const copyboard = board.map(cell => ({ ...cell }));

        const queue = [index];
        const visited = new Set();

        while (queue.length > 0) {
            const current = queue.shift();

            if (visited.has(current)) continue;
            visited.add(current);

            const cell = copyboard[current];

            if (!cell || cell.bombis) continue;

            // Открываем клетку
            cell.isclose = false;

            // Если вокруг есть цифра — дальше не распространяемся
            if (Number(cell.around) > 0) continue;

            // Определяем координаты клетки
            const row = Math.floor(current / width);
            const col = current % width;

            // Проверяем 8 соседних клеток
            for (let y = -1; y <= 1; y++) {
                for (let x = -1; x <= 1; x++) {

                    if (x === 0 && y === 0) continue;

                    const newRow = row + y;
                    const newCol = col + x;

                    // Проверяем границы поля
                    if (
                        newRow < 0 ||
                        newCol < 0 ||
                        newRow >= width ||
                        newCol >= width
                    ) continue;

                    const neighborIndex = newRow * width + newCol;

                    if (!visited.has(neighborIndex)) {
                        queue.push(neighborIndex);
                    }
                }
            }
        }

        setboard(copyboard);
    }
    restart(width,cof,customtime,t,setboard,setbombs,setexplore,setgameover,audioRef,setTime){
        const [b, bbs] = this.createBoard(width,cof)
        setTime(() =>{
            if(customtime){
                return customtime
            }
            else{
                return t
            }
        })
        setboard(b)
        setbombs(bbs)
        setexplore(false)
        setgameover(1)
        const audio = audioRef.current
        audio.pause()
        audio.currentTime = 0
    }
}