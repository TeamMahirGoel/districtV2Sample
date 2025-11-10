import * as components from './fundamentals.js';

const theme1 = {
    backgroundColor: "#131315",
    color: "#ffffff"
}

const body = document.getElementById('body');

const mainViewConfig = {
    id: 'main',
    style: {
        top: '0',
        bottom: '0',
        right: '0',
        left: '0',
        height: '100dvh',
        width: '100%',
        maxWidth: '500px',
        marginLeft: 'auto',
        marginRight: 'auto',
        borderBottomStyle: "none",
        borderTopStyle: "none",
        borderLeftStyle: "none",
        borderRightStyle: "none",
        position: 'relative',
        overflowX: "hidden",
        overflowY: "auto",
        // background: "linear-gradient(0deg,rgba(8, 8, 8, 1) 0%, rgba(18, 18, 18, 1) 100%)"
    }
}

let horizontalRepeaterScrollableConfig = {
    style: {
        borderBottomStyle: "none",
        borderTopStyle: "none",
        borderLeftStyle: "none",
        borderRightStyle: "none",
        width: '100%',
        height: 'auto',
        overflowX: "auto",
        overflowY: "hidden",
        scrollBehavior: "smooth",
        scrollSnapType: "x proximity",
        scrollPaddingTop: "0px",
        scrollPaddingBottom: "0px",
        scrollPaddingLeft: "10px",
        scrollPaddingRight: "0px",
        scrollSnapAlign: "start",
        flexDirection: "row",
        flexGrow: "0",
        background: "none",
        paddingTop: "10px",
        paddingBottom: "10px",
    }
}

let horizontalRepeaterConfig = {
    style: {
        borderBottomStyle: "none",
        borderTopStyle: "none",
        borderLeftStyle: "none",
        borderRightStyle: "none",
        width: '100%',
        height: 'auto',
        overflowX: "hidden",
        overflowY: "hidden",
        scrollBehavior: "smooth",
        scrollSnapType: "none",
        scrollPaddingTop: "0px",
        scrollPaddingBottom: "0px",
        scrollPaddingLeft: "0px",
        scrollPaddingRight: "0px",
        scrollSnapAlign: "none",
        flexDirection: "row",
        flexGrow: "0",
        flexWrap: "wrap",
        background: "none",
        paddingTop: "10px",
        paddingBottom: "10px",
    }
}

let sectionConfig = {
    style: {
        width: "100%",
        height: "auto",
        paddingTop: "12px",
        paddingBottom: "12px",
        paddingLeft: "0px",
        paddingRight: "0px",
        borderBottomStyle: "none",
        borderTopStyle: "none",
        borderLeftStyle: "none",
        borderRightStyle: "none",
        background: "none",
        flexGrow: "0"
    }
}

let cardConfig = {
    style: {
        width: '80%',
        height: 'auto',
        borderBottomStyle: "solid",
        borderTopStyle: "solid",
        borderLeftStyle: "solid",
        borderRightStyle: "solid",
        borderTopLeftRadius: "12px",
        borderTopRightRadius: "12px",
        borderBottomLeftRadius: "12px",
        borderBottomRightRadius: "12px",
        borderBottomWidth: "1px",
        borderTopWidth: "1px",
        borderLeftWidth: "1px",
        borderRightWidth: "1px",
        borderBottomColor: "#414141ff",
        borderTopColor: "#414141ff",
        borderLeftColor: "#414141ff",
        borderRightColor: "#414141ff",
        flexShrink: "0",
        background: "none",
        flexWrap: "nowrap",
        alignSelf: "stretch"
    },
}

let group1 = {
    style: {
        flexShrink: "0",
        background: "none",
        paddingLeft: "12px",
        paddingRight: "12px",
        paddingTop: "10px",
        paddingBottom: "8px",
        borderBottomStyle: "none",
        borderTopStyle: "none",
        borderLeftStyle: "none",
        borderRightStyle: "none",
        width: "100%",
        height: "auto",
        rowGap: "4px",
        columnGap: "4px"
    }
}

let group2 = {
    style: {
        flexShrink: "0",
        flexGrow: "0",
        background: "none",
        paddingLeft: "0px",
        paddingRight: "0px",
        borderBottomStyle: "none",
        borderTopStyle: "none",
        borderLeftStyle: "none",
        borderRightStyle: "none",
        width: "100%",
        height: "auto",
        rowGap: "6px",
        columnGap: "6px",
        flexDirection: "row",
        overflowX: "hidden",
        overflowY: "hidden",
        alignItems: "center"
    }
}

let text1 = {
    style: {
        fontSize: "18px",
        color: "#ffffff",
        // marginLeft: "12px",
        // marginRight: "12px",
    }
}

let text2 = {
    style: {
        fontSize: "10px",
        fontFamily: "Typold Medium",
        color: "#a2a3a7ff",
        // marginLeft: "12px",
        // marginRight: "12px",
        letterSpacing: "0px"
    }
}

let yellowText = {
    style: {
        fontSize: "12px",
        fontFamily: "Typold Medium",
        color: "#ecf6abff",
        // marginLeft: "12px",
        // marginRight: "12px"
    }
}

let offerConfig = {
    style: {
        fontSize: "12px",
        paddingTop: "4px",
        paddingBottom: "4px",
        color: "#ffffff",
        width: "100%",
        paddingLeft: "18px",
        marginRight: "0",
        marginLeft: "0",
        background: "linear-gradient(90deg,rgba(91, 84, 222, 1) 10%, rgba(66, 66, 201, 1) 48%, rgba(155, 25, 181, 1) 100%)"
    }
}

let ratingConfig = {
    style: {
        // display: "inline-flex",
        // flexDirection: "row",
        // alignItems: "center",
        fontSize: "12px",
        paddingTop: "1px",
        paddingBottom: "2px",
        color: "#ffffff",
        width: "fit-content%",
        paddingLeft: "6px",
        paddingRight: "6px",
        marginRight: "0",
        marginLeft: "0",
        borderTopLeftRadius: "6px",
        borderTopRightRadius: "6px",
        borderBottomLeftRadius: "6px",
        borderBottomRightRadius: "6px",
        background: "linear-gradient(118deg,rgba(17, 102, 46, 1) 12%, rgba(7, 84, 33, 1) 79%)"
    }
}

// Image aspect ratio maps by type
const imageStyles = {
    movie: { aspectRatio: "4/5" },
    food: { aspectRatio: "4/3" },
    event: { aspectRatio: "9/14" },
};

let movieImage = {
    style: {
        width: "100%",
        height: "auto",
        aspectRatio: "4/5",
        borderTopStyle: "none",
        borderBottomStyle: "none",
        borderLeftStyle: "none",
        borderRightStyle: "none",
        borderTopLeftRadius: "12px",
        borderTopRightRadius: "12px",
        borderBottomLeftRadius: "0px",
        borderBottomRightRadius: "0px"
    }
}

let foodImage = {
    style: {
        width: "100%",
        height: "auto",
        aspectRatio: "4/3",
        borderTopStyle: "none",
        borderBottomStyle: "none",
        borderLeftStyle: "none",
        borderRightStyle: "none",
        borderTopLeftRadius: "12px",
        borderTopRightRadius: "12px",
        borderBottomLeftRadius: "0px",
        borderBottomRightRadius: "0px"
    }
}

let eventImage = {
    style: {
        width: "100%",
        height: "auto",
        aspectRatio: "9/14",
        borderTopStyle: "none",
        borderBottomStyle: "none",
        borderLeftStyle: "none",
        borderRightStyle: "none",
        borderTopLeftRadius: "12px",
        borderTopRightRadius: "12px",
        borderBottomLeftRadius: "0px",
        borderBottomRightRadius: "0px"
    }
}

function createMovieCards(cards) {

    let repeaterOverride = {
        style: {
            rowGap: "12px",
            columnGap: "12px",
            justifyContent: "center"
        }
    }

    let repeater = components.createRepeater(horizontalRepeaterConfig, repeaterOverride);

    cards.forEach(config => {
        let cardOverride = {
            style: {
                width: "45%",
                rowGap: "0px",
                columnGap: "0px",
                paddingBottom: "6px",
                flexGrow: "0"
            }
        }

        let imgConfig = {
            src: config.image
        }

        let image = components.createImage(movieImage, imgConfig);

        let offer;
        if (config.offer) {
            offer = components.createText(text2, offerConfig, { textContent: config.offer })
        }

        let title = components.createText(text1, { textContent: config.title });
        let description1 = components.createText(text2, { textContent: config.description });

        let card = components.createCard(cardConfig, cardOverride);

        let group = components.createDiv(group1);

        card.appendChild(image);
        if (offer) card.appendChild(offer);

        group.appendChild(title);
        group.appendChild(description1);

        card.appendChild(group);
        repeater.appendChild(card);
    })

    return repeater;
}

function createFoodCards(cards) {
    let repeaterOverride = {
        style: {
            rowGap: "12px",
            columnGap: "12px",
            paddingLeft: "12px",
            paddingRight: "12px"
        }
    }

    let repeater = components.createRepeater(horizontalRepeaterScrollableConfig, repeaterOverride);

    cards.forEach(config => {
        let cardOverride = {
            style: {
                width: "80%",
                rowGap: "0px",
                columnGap: "0px",
                paddingBottom: "8px",
                flexGrow: "0"
            }
        }

        let imgConfig = {
            src: config.image
        }

        let image = components.createImage(foodImage, imgConfig);

        let offer;
        if (config.offer) {
            offer = components.createText(text2, offerConfig, { textContent: config.offer })
        }

        let title = components.createText(text1, { textContent: config.title });
        let description1 = components.createText(text2, { textContent: config.description });

        let description2;
        if (config.description2) {
            description2 = components.createText(text2, { textContent: config.description2 });
        }

        let card = components.createCard(cardConfig, cardOverride);

        let group = components.createDiv(group1);

        let horizontalGroup = components.createDiv(group2);

        let rating;
        if (config.rating) {
            rating = components.createText(text2, ratingConfig, { textContent: config.rating });
        }

        card.appendChild(image);
        if (offer) card.appendChild(offer);

        group.appendChild(title);

        if (rating) horizontalGroup.appendChild(rating);

        horizontalGroup.appendChild(description1);
        group.appendChild(horizontalGroup);

        if (description2) group.appendChild(description2);

        card.appendChild(group);

        repeater.appendChild(card);
    })

    return repeater;
}

function createEventCards(cards) {
    let repeaterOverride = {
        style: {
            rowGap: "12px",
            columnGap: "12px",
            paddingLeft: "12px",
            paddingRight: "12px"
        }
    }

    let repeater = components.createRepeater(horizontalRepeaterScrollableConfig, repeaterOverride);

    cards.forEach(config => {
        let cardOverride = {
            style: {
                width: "80%",
                rowGap: "0px",
                columnGap: "0px",
                paddingBottom: "8px",
                flexGrow: "0"
            }
        }

        let imgConfig = {
            src: config.image
        }

        let image = components.createImage(eventImage, imgConfig);

        let offer;
        if (config.offer) {
            offer = components.createText(text2, offerConfig, { textContent: config.offer })
        }

        let schedule;
        if (config.schedule) {
            schedule = components.createText(yellowText, { textContent: config.schedule })
        }

        let title = components.createText(text1, { textContent: config.title });
        let description1 = components.createText(text2, { textContent: config.description });

        let description2;
        if (config.description2) {
            description2 = components.createText(text2, { textContent: config.description2 });
        }

        let card = components.createCard(cardConfig, cardOverride);

        let group = components.createDiv(group1);

        card.appendChild(image);
        if (offer) card.appendChild(offer);

        if (schedule) group.appendChild(schedule);
        group.appendChild(title);
        group.appendChild(description1);

        if (description2) group.appendChild(description2);

        card.appendChild(group);

        repeater.appendChild(card);

    })

    return repeater;
}

let mainView = components.createView({ style: theme1 }, mainViewConfig);

let section1 = components.createDiv(sectionConfig);

section1.appendChild(createMovieCards([
    {
        image: "https://m.media-amazon.com/images/M/MV5BZjhkNjM0ZTMtNGM5MC00ZTQ3LTk3YmYtZTkzYzdiNWE0ZTA2XkEyXkFqcGc@._V1_.jpg",
        title: "Inception",
        description: "Sci‑Fi | English"
    },
    {
        image: "https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_.jpg",
        title: "Parasite",
        description: "Thriller | Korean",
        offer: "Flat ₹500 OFF"
    },
    {
        image: "https://m.media-amazon.com/images/M/MV5BOTNmYzY0MWQtZGZmNy00Y2Y4LWFmMDQtMTZjYTdiYzEwZGQ2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        title: "Amélie",
        description: "Romantic | French"
    },
    {
        image: "https://m.media-amazon.com/images/M/MV5BOTc1NTAxMWItMWFlNy00MmU2LTkwMTMtNzMwOTg5OTQ5YTFiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        title: "Pan’s Labyrinth",
        description: "Fantasy | Spanish"
    }
]
))

let section2 = components.createDiv(sectionConfig);

section2.appendChild(createFoodCards([
    {
        image: "https://m.media-amazon.com/images/M/MV5BZjhkNjM0ZTMtNGM5MC00ZTQ3LTk3YmYtZTkzYzdiNWE0ZTA2XkEyXkFqcGc@._V1_.jpg",
        title: "Inception",
        description: "Sci‑Fi | English",
        offer: "Flat 50% OFF",
        description2: "₹29000 onwards",
        rating: "4.2 ★"
    },
    {
        image: "https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_.jpg",
        title: "Parasite",
        description: "Thriller | Korean",
        description2: "₹29000 onwards",
        rating: "4.2 ★"
    },
    {
        image: "https://m.media-amazon.com/images/M/MV5BOTNmYzY0MWQtZGZmNy00Y2Y4LWFmMDQtMTZjYTdiYzEwZGQ2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        title: "Amélie",
        description: "Romantic Comedy | French",
        offer: "Flat ₹500 OFF",
        description2: "₹29000 onwards",
        rating: "4.2 ★"
    },
    {
        image: "https://m.media-amazon.com/images/M/MV5BOTc1NTAxMWItMWFlNy00MmU2LTkwMTMtNzMwOTg5OTQ5YTFiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        title: "Pan’s Labyrinth",
        description: "Fantasy | Spanish",
        description2: "₹29000 onwards",
        rating: "4.2 ★"
    }
]
))

let section3 = components.createDiv(sectionConfig);

section3.appendChild(createEventCards([
    {
        image: "https://m.media-amazon.com/images/M/MV5BZjhkNjM0ZTMtNGM5MC00ZTQ3LTk3YmYtZTkzYzdiNWE0ZTA2XkEyXkFqcGc@._V1_.jpg",
        title: "Akon India Tour 2025 | Delhi",
        description: "Yashbhomi Convention Center, Delhi",
        description2: "₹29000 onwards",
        offer: "Flat 50% OFF",
        schedule: "Sunday, 17 Nov, 8:00 AM"
    },
    {
        image: "https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_.jpg",
        title: "Parasite",
        description: "Thriller | Korean"
    },
    {
        image: "https://m.media-amazon.com/images/M/MV5BOTNmYzY0MWQtZGZmNy00Y2Y4LWFmMDQtMTZjYTdiYzEwZGQ2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        title: "Amélie",
        description: "Romantic Comedy | French",
        offer: "Flat ₹500 OFF"
    },
    {
        image: "https://m.media-amazon.com/images/M/MV5BOTc1NTAxMWItMWFlNy00MmU2LTkwMTMtNzMwOTg5OTQ5YTFiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        title: "Pan’s Labyrinth",
        description: "Fantasy | Spanish"
    }
]
))

mainView.appendChild(section1);
mainView.appendChild(section2);
mainView.appendChild(section3);

// for (let i = 0; i < 7; i++) {
//     let repeater1 = components.createRepeater(horizontalRepeaterScrollableConfig);
//     for (let i = 0; i < 7; i++) {
//         let card = components.createCard(cardConfig);
//         repeater1.appendChild(card);
//     }

//     mainView.appendChild(repeater1);
// }


body.appendChild(mainView);

