/* const API_KEY = "a19f1958e884be32b3c6672f1931552d"

const metalMapping = {
    Gold: "XAU",
    Silver: "XAG",
    Platinum: "XPT",
    Palladium: "XPD",
}

export const getMetalData = async (metal) => {
    const code = metalMapping[metal];

    const res = await fetch(
        `https://api.metalpriceapi.com/v1/latest?api_key=${API_KEY}&base=${code}&currencies=USD`
    );

    const result = await res.json();

    console.log("API RESULT:", result);

    if (!res.ok || !result.success) {
        throw new Error(result?.error?.info || "API Failed");
    }

    const price = result.rates["USD"]; 

    return {
        name: metal,
        price: price.toFixed(2),
        open: (price - 50).toFixed(2),
        close: (price - 20).toFixed(2),
        timestamp: new Date().toLocaleTimeString(),
    };
}; */



export const getMetalData = async (metal) => {
    const metals = {
        Gold: { price: 6000, timestamp: "10:30 AM" },
        Silver: { price: 75, timestamp: "10:31 AM" },
        Platinum: { price: 2500, timestamp: "10:32 AM" },
        Palladium: { price: 3000, timestamp: "10:33 AM" }
    };

    const selected = metals[metal];

   
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
        name: metal,
        price: selected.price.toFixed(2),
        open: (selected.price - 50).toFixed(2),
        close: (selected.price - 20).toFixed(2),
        timestamp: selected.timestamp,
    };
};