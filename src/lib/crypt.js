import CryptoJS from 'crypto-js'

export function encrypt(str, key) {
    if (!str) return str
    const KEY = CryptoJS.enc.Utf8.parse(key)
    const encrypted = CryptoJS.AES.encrypt(str, KEY, {
        iv: KEY,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
    })
    return encrypted.toString()
}
export function decrypt(str, key) {
    if (!str) return str
    const KEY = CryptoJS.enc.Utf8.parse(key)
    try {
        const decrypted = CryptoJS.AES.decrypt(str, KEY, {
            iv: KEY,
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
        })
        return decrypted.toString(CryptoJS.enc.Utf8)
    } catch (e) {
        console.error(e)
        return ""
    }
}