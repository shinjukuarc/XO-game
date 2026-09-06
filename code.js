function indicatorColorChange() {
    const indicator = document.querySelector('.indicator')
    if (indicator.textContent.includes('X')) {
        indicator.classList.add('x-red')
        indicator.classList.remove('o-blue')
    } else if (indicator.textContent.includes('O')) {
        indicator.classList.remove('x-red')
        indicator.classList.add('o-blue')
    }
}

indicatorColorChange()