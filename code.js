const vsAI = document.querySelector('.vs-ai')
vsAI.addEventListener('click', ()=> {
    let message = document.createElement('div')
    message.innerHTML= '<div>This feature is under maintenance</div>'
    message.classList.add('faded-cunt')
    vsAI.closest('.game-mode').after(message)
    setTimeout(()=> {
        message.classList.add('message')
        setTimeout(()=> {
            message.remove()
        },2600)
    },10)
})
//---------------------------------------------------------------------
let gameboard = [new Array(3), new Array(3), new Array(3)]
//---------------------------------------------------------------------



let alert = document.querySelector('.alert')
let alertBg = document.querySelector('.alert-background')
let playerOne = document.querySelector('#playerOne')
let playerTwo = document.querySelector('#playerTwo')
let playerOneTitle = document.querySelector('.playerOne .player-title')
let playerTwoTitle = document.querySelector('.playerTwo-or-ai .player-title')
let start = document.querySelector('.start')
let cancel = document.querySelector('.cancel')
let gameMode = document.querySelector('.selected')
let vsPlayer = document.querySelector('.vs-player')
let playerOneScore = document.querySelector('.playerOne .score-tile')
let playerTwoScore = document.querySelector('.playerTwo-or-ai .score-tile')
let gameflag = false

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
function changePlayerTitles() {
    playerOneTitle.textContent = gameMode.classList.contains('vs-ai') ? 'You' : (playerOne.value ? playerOne.value : 'player 1')
    playerTwoTitle.textContent = gameMode.classList.contains('vs-ai') ? 'AI' : (playerTwo.value ? playerTwo.value : 'player 2')
}
function resetScore() {
    playerOneScore.textContent=0
    playerTwoScore.textContent=0
}
function startGame() {
    gameflag = true
    changePlayerTitles()
    resetScore()
    hideAlert()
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
        startGame()
    }
})
start.addEventListener('click', ()=>{
    startGame()
})
cancel.addEventListener('click', ()=>{
    hideAlert()
    vsAI.click()
})



let cells = document.querySelectorAll('.cell')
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

