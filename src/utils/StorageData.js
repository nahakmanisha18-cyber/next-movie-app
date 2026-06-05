export const setStorageData = (data) => {
    sessionStorage.setItem("movie", JSON.stringify(data))
}

export const getStorageData = () => {
    return JSON.parse(sessionStorage.getItem("movie")) || []
}