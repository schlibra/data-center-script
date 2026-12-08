export function getUrlParam(key) {
    const urlSearchParam = new URLSearchParams(window.location.search)
    return urlSearchParam.get(key) || null
}