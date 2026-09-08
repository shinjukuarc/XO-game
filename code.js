const versusAI = document.querySelector('.vs-ai')
versusAI.addEventListener('click', ()=> {
    let message = document.createElement('div')
    message.innerHTML= '<div>This feature is under maintenance</div>'
    message.classList.add('faded-cunt')
    versusAI.closest('.game-mode').after(message)
    setTimeout(()=> {
        message.classList.add('message')
        setTimeout(()=> {
            message.remove()
        },2600)
    },10)
})