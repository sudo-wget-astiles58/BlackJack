
const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SUITS = ['♠︎', '♣︎', '♥︎', '♦︎'];

const CARD_MODEL = document.createElement('div');
CARD_MODEL.classList.add('card');

const DEALER = document.getElementById("dealer");
const PLAYER = document.getElementById("player");
const HIT_BUTTON = document.getElementById("hit-button");
const PASS_BUTTON = document.getElementById("pass-button");
const BUTTON_CONTAINER = document.getElementById("button-container");
const NOTICE = document.getElementById("notice");
const NEXT_HAND_BUTTON = document.getElementById("next-hand-button");



let allDecks = [];
let dealerHand = [];
let playerHand = [];




//PART 1
const createDeck = () => {

    const deck = [];

    SUITS.forEach((suit) => {
        VALUES.forEach((value) => {
            const card = value + suit;
            deck.push(card)
        })
    })
    return deck;
}


const shuffleDecks = (num) => {
    for (let i = 0; i < num; i++) {
        const newDeck = createDeck()
        allDecks = [...allDecks, ...newDeck]
        // console.log(allDecks);
    }

}


const pullCard = () => {
    let total = allDecks.length;
    let randomNum = Math.floor(Math.random() * total)
    // console.log(randomNum);
    let randomCard = allDecks.splice(randomNum, 1);
    return randomCard[0];
}

// console.log(createDeck());
//PART 2

const dealHands = () => {
    playerHand = [pullCard(), pullCard()];
    playerHand.forEach((card) => {
        const newCard = CARD_MODEL.cloneNode(true);
        newCard.innerHTML = card;
        (card.includes('♥︎') || card.includes('♦︎')) && newCard.setAttribute('data-red', true)
        PLAYER.append(newCard)
    })

    dealerHand = [pullCard(), pullCard()];
    dealerHand.forEach((card, index) => {
        const newCard = CARD_MODEL.cloneNode(true);
        index === 0 ? newCard.classList.add('back') : newCard.innerHTML = card;
        (card.includes('♥︎') || card.includes('♦︎')) && newCard.setAttribute('data-red', true);
        DEALER.append(newCard)
    })
    // playerHand.push();
    // dealerHand.push(pullCard());
    // playerHand.push(pullCard());
    // dealerHand.push(pullCard());

    console.log(playerHand);
}

//PART 3

//new func to caluclate the value

const calcValue = (hand) => {
    let value = 0;
    let hasAce = 0;
    hand.forEach((card) => {
        // console.log(card);
        if (card.length === 3) {
            if (card[0] === 'A') {
                hasAce += 1
            } else {
                (card[0] === 'K' || card[0] === 'Q' || card[0] === 'J') ? value += 10 : value += Number(card[0])
            }
        } else if (card.length > 3) {
            value += 10
        }
    })

    if (hasAce > 0) {
        value + 11 > 21 ? value += 1 : value += 11
        value += (hasAce - 1) * 1
    }
    return value;
}


//add event listener to the button
const hitPlayer = () => {
    const newCard = pullCard();
    playerHand.push(newCard)
    const newCardNode = CARD_MODEL.cloneNode(true);
    newCardNode.innerHTML = newCard;
    PLAYER.append(newCardNode)
    let handValue = calcValue(playerHand);
    // console.log(handValue);

    if (handValue > 21 && playerHand.includes('A')) {
        handValue -= 10;
    } else if (handValue > 21) {
        // const hiddenCard = DEALER.children[0];
        // hiddenCard.classList.remove("back");
        // hiddenCard.innerHTML = dealerHand[0];
        flipDealer();
        disableButtons();

        console.log(handValue, playerHand, 'Player BUSTS!');
        alert("bust")
    }


};


const decideWinner = async () => {
    let dealerValue = await calcValue(dealerHand);
    let playerValue = await calcValue(playerHand);
    // await console.log(dealerHand);

    disableButtons();
    // alert()
    if (dealerValue > playerValue) {
        console.log(dealerValue, dealerHand, playerValue, playerHand)
        alert(`Dealer has ${dealerValue} and you have ${playerValue}, dealer wins!`)
    }
    else if (dealerValue === playerValue) {
        console.log(dealerValue, dealerHand, playerValue, playerHand)
        alert(`Dealer has ${dealerValue} and you have ${playerValue}. PUSH! Hit "NEW HAND" to play again`)
    }
    else {
        console.log(dealerValue, dealerHand, playerValue, playerHand)
        alert(`Dealer has ${dealerValue} and you have ${playerValue}, YOU WON!`)
    }
}

const hitDealer = async () => {
    //flip green card
    flipDealer();
    // const hiddenCard = DEALER.children[0];
    // hiddenCard.classList.remove("back");
    // hiddenCard.innerHTML = dealerHand[0]

    //calculate hand value
    let handValue = await calcValue(dealerHand);
    disableButtons();
    if (handValue < 16) {
        let newCard = pullCard()
        dealerHand.push(newCard)
        const newCardNode = CARD_MODEL.cloneNode(true);
        newCardNode.innerHTML = newCard;
        DEALER.append(newCardNode);
        handValue = await calcValue(dealerHand)
    }

    if (handValue < 16) {
        hitDealer();
    }
    else if (handValue === 21) {

        console.log(handValue, dealerHand, playerHand);
        alert("dealer wins! Dealer has 21")
    } else if (handValue > 21) {

        console.log(handValue, dealerHand, 'Dealer BUSTS!')
        alert("dealer busts")
    }
    else {
        decideWinner()
    }

};


const clearHands = () => {
    while (DEALER.children.length > 0) {
        DEALER.children[0].remove()
    }
    while (PLAYER.children.length > 0) {
        PLAYER.children[0].remove()
    }
}
const nextHand = () => {
    clearHands();
    playerHand = [];
    dealerHand = [];
    dealHands();
    enableButtons();

}
const flipDealer = () => {
    const hiddenCard = DEALER.children[0];
    hiddenCard.classList.remove("back");
    hiddenCard.innerHTML = dealerHand[0];
}
const disableButtons = () => {
    document.getElementById("hit-button").disabled = true;
    document.getElementById("pass-button").disabled = true;
}
const enableButtons = () => {
    document.getElementById("hit-button").disabled = false;
    document.getElementById("pass-button").disabled = false;
}


HIT_BUTTON.addEventListener('click', hitPlayer);
PASS_BUTTON.addEventListener('click', hitDealer);
NEXT_HAND_BUTTON.addEventListener('click', nextHand)






shuffleDecks(5)
dealHands();


// console.log(pullCard());
// console.log((allDecks));
// console.log((allDecks.length));

// console.log(pullCard());
// console.log((allDecks.length));

// console.log(pullCard());
// console.log((allDecks.length));










