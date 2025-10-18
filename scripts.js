let nextPlayer = 'X'; // takes a value of either 'X' or 'O' according to the game turns

//initalize the game by setting the value inside next-lbl to nextPlayer
document.getElementById('next-lbl').innerText = nextPlayer;
//hint: you could use innerText for this 

//This call will create the buttons needed for the gameboard.
createGameBoard()

function createGameBoard()
{
    // Programatically add a button with square brackets enclosing an empty space to each cell in the gameboard
    // Programatically add 'takeCell' as an event listener to all the buttons on the board
    let btns = document.querySelectorAll('button');

    for (let i=1; i<=9; i++)
    {
        const cell = document.getElementById('c' + (i));
        const button = document.createElement('button');
        button.innerText = '[ ]';
        button.addEventListener('click', takeCell);
        cell.appendChild(button);
        /*
            Assign an event listener to each of the buttons in btns.
            The event to listen for should be 'click'. You will need to pass 
            the event to takeCell. Review the slides for the trick on how to ]
            pass a parameter.
        */
    }
}

// This function will be used to respond to a click event on any of the board buttons.
function takeCell(event)
{
    const button = event.target;
    /*
        When the button is clicked, the space inside its square brackets is replaced by the value in the nextPlayer before switching it
    */
    button.innerText = `[${nextPlayer}]`;
    button.disabled = true;
    // Make sure the button is clickable only once (I didn't mention how to do that, look it up :) )

    nextPlayer = nextPlayer === 'X' ? 'O' : 'X';
    document.getElementById('next-lbl').innerText = nextPlayer;

    // Check if the game is over
    if (isGameOver())
    {
        document.getElementById('game-over-lbl').innerHTML = '<h1>Game Over</h1>';
        // let the label with the id 'game-over-lbl' display the words 'Game Over' inside <h1> element
    }

    // I'll leave declaring the winner for your intrinsic motivation, it's not required for this assignment 
}

function isGameOver()
{
    const button = document.querySelectorAll('#gameboard button');
    for (const b of button) {
        if (!b.disabled) return false;
    }
    return true;
    // This function returns true if all the buttons are disabled and false otherwise 
}
