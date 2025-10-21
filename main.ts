let escolha = 0
input.onGesture(Gesture.Shake, function () {
    escolha = Math.randomRange(0, 2)
    if (escolha == 0) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (escolha == 1) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
