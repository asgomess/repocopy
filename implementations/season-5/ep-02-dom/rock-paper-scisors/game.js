window.addEventListener('DOMContentLoaded', () => {
  const images = {
    0: './assets/paper.png',
    1: './assets/scissors.png',
    2: './assets/rock.png'
  };

  const gameScore = {
    player1: 0,
    player2: 0
  };

  function start() {
    const app = document.querySelector('.container-app');
    const game = document.createElement('div');
    game.className = 'game';
    const player1 = document.createElement('div');
    player1.className = 'player1';
    player1.innerHTML = '<h2>Player 1</h2>';
    const player2 = document.createElement('div');
    player2.className = 'player2';
    player2.innerHTML = '<h2>Player 2</h2>';
    game.appendChild(player1);
    game.appendChild(player2);

    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'button-container';
    const button = document.createElement('button');
    button.innerText = 'Play Round';

    buttonContainer.appendChild(button);

    app.appendChild(game);
    app.appendChild(buttonContainer);

    button.addEventListener('click', () => playRound(player1, player2));
  }

  function createPlayerImg(node, id, src) {
    let img = node.querySelector('img');
    let score = node.querySelector('#score');

    if (!img && !score) {
      img = document.createElement('img');
      score = document.createElement('p');
    }

    score.id = 'score';
    score.innerHTML = `Score: ${gameScore[id]}`;
    img.innerHTML = '';
    img.id = id;
    img.src = src;

    node.appendChild(score);
    node.appendChild(img);
  }

  function playRound(player1, player2) {
    const random1 = Math.floor(Math.random() * 3);
    const random2 = Math.floor(Math.random() * 3);

    let winner = 'player1';

    if (
      (random2 === 0 && random1 === 2) ||
      (random2 === 1 && random1 === 0) ||
      (random2 === 2 && random1 === 1)
    ) {
      winner = 'player2';
    }

    if (!(random1 === random2)) {
      gameScore[winner]++;
    }

    createPlayerImg(player1, player1.className, images[random1]);
    createPlayerImg(player2, player2.className, images[random2]);
  }

  start();
});
