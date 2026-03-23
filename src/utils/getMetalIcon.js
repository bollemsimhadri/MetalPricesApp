
export const getIcon = (metal) => {
    switch (metal) {
        case "Gold":
            return { name: "gold", color: "#FFD700" };
        case "Silver":
            return { name: "silverware", color: "#C0C0C0" };
        case "Platinum":
            return { name: "diamond-stone", color: "#E5E4E2" };
        case "Palladium":
            return { name: "atom", color: "#BFC1C2" };
        default:
            return { name: "circle", color: "#333" };
    }
};