import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react";
import apiClient from "../services/httpClient.js"


function convertToRequestData(requestApiData) {

    function convertCardData(card) {
        return {
            name: card.name,
            elixirCost: card.elixirCost,
            iconUrl: card.iconUrl
        }
    }

    let currentDeckData = requestApiData.requestData.currentDeck;
    currentDeckData = currentDeckData.map(
        (e) => convertCardData(e)
    );

    return {
        status_code: requestApiData.status_code,
        tag: requestApiData.requestData.tag,
        name: requestApiData.requestData.name,
        expLevel: requestApiData.requestData.expLevel,
        trophies: requestApiData.requestData.trophies,
        wins: requestApiData.requestData.wins,
        losses: requestApiData.requestData.losses,
        clan: {
            name: requestApiData.requestData.clan.name,
            tag: requestApiData.requestData.clan.tag
        },
        currentFavouriteCard: {
            name: requestApiData.requestData.currentFavouriteCard.name,
            elixirCost: requestApiData.requestData.currentFavouriteCard.elixirCost,
            iconUrl: requestApiData.requestData.currentFavouriteCard.iconUrl
        },
        userPhotoUrl: requestApiData.requestData.userPhotoUrl,
        currentDeck: currentDeckData,
        currentDeckSupportCard: {
            name: requestApiData.requestData.currentDeckSupportCard.name,
            iconUrl: requestApiData.requestData.currentDeckSupportCard.iconUrl
        }
    }
}


function PlayerData() {
    const { playerTag } = useParams();
    const [playerData, setPlayerData] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        getPlayerData().then();
    }, []);

    function getStatusCode(requestData) {
        return requestData.status_code
    }

    const getPlayerData = async () => {

        try {
            const requestData = await apiClient.get(
                `http://127.0.0.1:8001/api/users/${playerTag}`
            )
            const statusCode = getStatusCode(requestData);
            console.log(`Request status: ${statusCode}.`)
            if (statusCode !== 200) {
                let message = "";
                if (statusCode === 404) {
                    message = "Wrong player tag."
                } else {
                    message = "Api client error, please come later."
                }
                setPlayerData(
                    {
                        "statusCode": statusCode,
                        "message": message
                    }
                )
            } else {
                setPlayerData(
                    convertToRequestData(requestData)
                );
            }
        } catch (error) {
            console.error("Error", error.name)
        }
    }
    if (Object.keys(playerData).length !== 0) {
        if (playerData.status_code === 200) {
            return <>
                <div>
                    <div>
                        <img
                            src={playerData.currentFavouriteCard.iconUrl}
                            alt={playerData.currentFavouriteCard.name}/>
                        <h2>Favourite card: {playerData.currentFavouriteCard.name}</h2>
                    </div>
                    <h2>Name: {playerData.name}</h2>
                    <h2>Trophies: {playerData.trophies}</h2>
                    <h2>W/L: {playerData.wins}/{playerData.losses}</h2>
                    <h2>Clan: {playerData.clan.name}, Clan Tag: {playerData.clan.tag}</h2>
                    <h1>Current Deck</h1>
                    <div className="DeckBox">
                        {playerData.currentDeck.map(
                            (item, index) => (
                                <div key={index}>
                                    <div>
                                        <img
                                            src={item.iconUrl}
                                            alt={item.name}
                                            width={110}
                                        />
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </>
        } else {
            return <>
                <h2>{playerData.message}</h2>
                <button
                    className="back-to-main-page"
                    onClick={() => {navigate("/")}}
                >Вернуться
                </button>
            </>
        }

    } else {
        return <>
            <div>
                <h1>Wait...</h1>
            </div>
        </>
    }
}


export default PlayerData;
