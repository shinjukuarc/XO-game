const vsAI = document.querySelector('.vs-ai')
vsAI.addEventListener('click', ()=> {
    let message = document.createElement('div')
    message.textContent= 'This feature is under maintenance'
    message.classList.add('faded-cunt')
    vsAI.closest('.game-mode').after(message)
    setTimeout(()=> {
        message.classList.add('message')
        setTimeout(()=> {
            message.remove()
        },2600)
    },10)
})

//UI:
const alert = document.querySelector('.alert')
const alertBg = document.querySelector('.alert-background')
const playerOne = document.querySelector('#playerOne')
const playerTwo = document.querySelector('#playerTwo')
const gameMode = document.querySelector('.selected')
const vsPlayer = document.querySelector('.vs-player')
const playerOneTitle = document.querySelector('.playerOne .player-title')
const playerTwoTitle = document.querySelector('.playerTwo-or-ai .player-title')
const start = document.querySelector('.start')
const cancel = document.querySelector('.cancel')
const playerOneScore = document.querySelector('.playerOne .score-tile')
const playerTwoScore = document.querySelector('.playerTwo-or-ai .score-tile')
let gameflag = false

//alert
function hideAlert() {
    alertBg.classList.add('hide')
    alert.classList.add('hide')
}
function showAlert() {
    if (gameMode.classList.contains('vs-player')) {
        alertBg.classList.remove('hide')
    alert.classList.remove('hide')
    playerOne.focus()
    changeShow()
    }
}
function changeShow() {
    flagAlert = true
    alertBg.addEventListener('click', function event() {
        if (!flagAlert) return
        cancel.click()
        flagAlert = !flagAlert
        alertBg.removeEventListener('click', event)
    })
    document.addEventListener('keydown', function event(e) {
        if (!flagAlert) return
        (e.key==='Escape') ? cancel.click() : ''
        flagAlert = !flagAlert
        document.removeEventListener('keydown', event)
    })
}  
showAlert()
vsPlayer.addEventListener('click', ()=>{
    showAlert()
})
playerOne.addEventListener('keydown', (e)=>{
    if (e.key==='Enter') {
        playerTwo.focus()
    }
})
playerTwo.addEventListener('keydown', (e)=>{
    if (e.key==='Enter') {
        gameflag = true
        hideAlert()
        game(cells, playerOne, playerTwo)
    }
})
start.addEventListener('click', ()=>{
    gameflag = true
    hideAlert()
    game(cells, playerOne, playerTwo)
})
cancel.addEventListener('click', ()=>{
    hideAlert()
    vsAI.click()
})





//Main:
const cells = document.querySelectorAll('.cell')
showError(cells)

let gameObj
game(playerOne, playerTwo)
cells.forEach(cell => {
    cell.addEventListener('click', (e) => {

        if (gameflag) {
            //getting the coordinates of the cell played at, to ammend it to gameboard
            const num = cell.dataset.num
            const row = Math.floor((num-1) / 3)
            const col = (num-1) % 3
            gameObj.ammendToGameboard(row, col)

            //ammending the play into display
            if (gameObj.showPlayTurn()) {e.target.textContent = 'x'} else {e.target.textContent = 'o'}

            //check if game ended
            let status = checkGameboard(gameObj)
            if (status.gameState !== 'not finished') {
                gameflag = false
           } 
            if (status.gameState === 'win') {

                if (status.winner === 'x') {
                    gameObj.incGamesWonX()
                } else {gameObj.incGamesWonO()}

            }

            if (gameflag) {
                //next round
                gameObj.nextRound()
            } else {
                //next game
                gameObj.nextGame()
                        
            }
        }
                
    })
})



//functions for main

function showError(cells) {
    let flagError = false

    cells.forEach(el => {
    el.addEventListener('click', () => {
        if (!gameflag && !flagError) {
            let error = document.createElement('div')
            error.classList.add('error')
            error.innerHTML =
                'This wont work as u r currently in (vs AI - mode) which is under maintenance still, so press/click the (vs Player - mode) for now plz.<br><span>(click the message to delete)</span>'
            document.body.append(error)
            flagError = true
            let fadeInTimer = setTimeout(() => {
                error.classList.add('unfaded')
                let fadeOutTimer = setTimeout(() => {
                    error.classList.remove('unfaded')
                    let removeTimer = setTimeout(() => {
                        error.remove()
                        flagError = false
                    }, 600)
                }, 6000)
            }, 10)

            error.addEventListener('click', () => {
                error.remove()
                flagError = false

                clearTimeout(fadeInTimer)
                clearTimeout(fadeOutTimer)
                clearTimeout(removeTimer)
            })
        }
    })
})
}

function gameFactory() {
    let gameboard = [Array(3), Array(3), Array(3)]
    let gameStory = {currentGame:1, currentRound:1}
    let xPlayer = {name, gamesWon:0}
    let oPlayer = {name, gamesWon:0}
    //true means 'x', false means 'o'
    let gameTurn = true
    let playTurn = true

    let ammendToGameboard = (row, col) => {
        gameboard[row][col] = playTurn ? 'x' : 'o'
    }

    let showGameboard = (row, col) => {
        return gameboard[row][col]
    }

    let showPlayTurn = () => {return playTurn}
    let showGameTurn = () => {return GameTurn}

    let showCurrentGame = () => {return gameStory.currentGame}
    let showCurrentRound = () => {return gameStory.currentRound}

    let nextWholeGame = () => {
        gameboard = [Array(3), Array(3), Array(3)]
        gameStory.currentGame = 1
        xPlayer.name = ''
        oPlayer.name = ''
    }

    let nextGame = () => {
        gameStory.currentGame+=1
        gameTurn = !gameTurn
        gameStory.currentRound = 1
        playTurn = gameTurn
    }

    let nextRound = () => {
        gameStory.currentRound+=1
        playTurn = !playTurn
    }

    let incGamesWonX = () => {xPlayer.gamesWon+=1}
    let incGamesWonO = () => {oPlayer.gamesWon+=1}

    return {
        ammendToGameboard,
        showGameboard,
        showPlayTurn,
        showGameTurn,
        nextWholeGame,
        nextGame,
        nextRound,
        incGamesWonO,
        incGamesWonX,
        xPlayer,
        oPlayer,
        showCurrentRound,
        showCurrentGame
    }

}
function changePlayerTitles(gameObj) {
    playerOneTitle.textContent = gameObj.xPlayer.name
    playerTwoTitle.textContent = gameObj.oPlayer.name
}
function changeScores(gameObj) {
    playerOneScore.textContent = gameObj.xPlayer.gamesWon
    playerTwoScore.textContent = gameObj.oPlayer.gamesWon
}

function game(playerOne, playerTwo) {
    // vs player mode 
    if (gameflag && gameMode.classList.contains('vs-player')) {
        gameObj = gameFactory()
        gameObj.xPlayer.name = playerOne.value || 'player 1'
        gameObj.oPlayer.name = playerTwo.value || 'player 2'
        changePlayerTitles(gameObj)
        changeScores(gameObj)
    }

}

function checkGameboard(gameObj) {
    let gameWin
    let winner
    let gameFill
    let gameState
    //create returned object
    let returnedObj = {}
    //create a replica of gameboard to be able to see if its filled
    let gameboardRep = [Array(3), Array(3), Array(3)]

    //create arrays to collect the values of the identity lines
    let negGradArr = []
    let posGradArr = []
    
    //checks if the gameboard won
    for (let a=0; a<3; a++) {
        //create the vert and horizontal values array
        let vertArr = []
        let horizArr = []
        for (let b=0; b<3; b++) {
            //collect for 3 vertical
            vertArr.push(gameObj.showGameboard(a,b))

            //collect 3 horizontal
            horizArr.push(gameObj.showGameboard(b,a))

            //add the values to make the replica
            gameboardRep[a][b] = gameObj.showGameboard(a,b)
            } 

        //check each vertical then erase it
        if (vertArr.length === 3) {
            if ((vertArr.every(el=> el==='x') || vertArr.every(el=> el==='o'))) {
                gameWin = true
            } else {
                //reset array if no matching found
                vertArr = ['']
            }
            if (vertArr.every(el=> el==='x')) {
                winner = 'x'
                break
            }
            if (vertArr.every(el=> el==='o')) {
                winner = 'o'
                break
            }
        }

        //check each horizontal then erase it
        if (horizArr.length === 3) {
            if ((horizArr.every(el=> el==='x') || horizArr.every(el=> el==='o'))) {
                gameWin = true
            } else {
                //reset array if no matching found
                horizArr = ['']
            }
            if (horizArr.every(el=> el==='x')) {
                winner = 'x'
                break
            }
            if (horizArr.every(el=> el==='o')) {
                winner = 'o'
                break
            }
        }
        
        //collect for 3 y=-x (negative identity line) (negative gradient) then 3 y=x (identity line) (positive gradient)
        negGradArr.push(gameObj.showGameboard(a,a))
        posGradArr.push(gameObj.showGameboard(a,2-a))

        //check each identity line then erase it
        //neg grad identity line
        if (negGradArr.length === 3) {
            if ((negGradArr.every(el=> el==='x') || negGradArr.every(el=> el==='o'))) {
                gameWin = true
            }
            if (negGradArr.every(el=> el==='x')) {
                winner = 'x'
                break
            }
            if (negGradArr.every(el=> el==='o')) {
                winner = 'o'
                break
            }
        }
        
        //pos grad identity line
        if (posGradArr.length === 3) {
            if ((posGradArr.every(el=> el==='x') || posGradArr.every(el=> el==='o'))) {
                gameWin = true
            }
            if (posGradArr.every(el=> el==='x')) {
                winner = 'x'
                break
            }
            if (posGradArr.every(el=> el==='o')) {
                winner = 'o'
                break
            }
        }
    }
 
    gameFill = !hasEmptySlots(gameboardRep)
    
    if (!gameWin && gameFill) {
        gameState = 'draw'
    } else if (gameWin) {
        gameState = 'win'
        //add winner variable to returnedObj
        returnedObj.winner = winner
    } else if (!gameWin && !gameFill) {
        gameState = 'not finished'
    }

    //add gameState variablet to returnedObj
    returnedObj.gameState = gameState

    return returnedObj
}

function hasEmptySlots(arr) {
    for (let a=0; a<3; a++) {
        for (let b=0; b<3; b++) {
            if (arr[a][b] === undefined) {
                //true here means that there is a missing/empty part
                return true
            }
        }
    }
    //false here means that there isn't a missing/empty part
    return false
}