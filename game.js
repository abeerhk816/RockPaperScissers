const btns = document.querySelectorAll('.choices button')
const userScoreEl = document.getElementById('userScore')
const compScoreEl = document.getElementById('compScore')
const resultEl = document.getElementById('result')
let userScore = 0
let compScore = 0

function compChoice() {
  const opts = ['rock','paper','scissors']
  return opts[Math.floor(Math.random() * opts.length)]
}

function playRound(user) {
  const comp = compChoice()
  if (user === comp) {
    resultEl.textContent = `Tie! You both chose ${user}`
    resultEl.className = 'tie'
  } else if (
    (user === 'rock' && comp === 'scissors') ||
    (user === 'paper' && comp === 'rock') ||
    (user === 'scissors' && comp === 'paper')
  ) {
    userScore++
    userScoreEl.textContent = userScore
    resultEl.textContent = `You win! ${user} beats ${comp}`
    resultEl.className = 'win'
  } else {
    compScore++
    compScoreEl.textContent = compScore
    resultEl.textContent = `You lose! ${comp} beats ${user}`
    resultEl.className = 'lose'
  }
}

btns.forEach(b => b.addEventListener('click', () => playRound(b.dataset.choice)))
