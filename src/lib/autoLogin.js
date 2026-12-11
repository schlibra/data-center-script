import {decrypt} from "./crypt";
import {do1panelLogin, doOpenListLogin, doQinglongLogin, doSiyuanNoteLogin, doV2rayaLogin} from "../sites";

export function initAutoLogin() {
    function onMessage(e) {
        if (e.data.autologin) {
            window.opener.postMessage({autoLoginReady: true}, e.origin)
            let autoLoginArgs = e.data.autologin
            switch (autoLoginArgs.length % 4) {
                case 1:
                    autoLoginArgs += "==="
                    break
                case 2:
                    autoLoginArgs += "=="
                    break
                case 3:
                    autoLoginArgs += "="
            }
            autoLoginArgs = JSON.parse(atob(autoLoginArgs))
            let autoLoginData = JSON.parse(decrypt(autoLoginArgs.data, autoLoginArgs.key))
            if (window.location.href.startsWith(autoLoginData.url)) {
                switch (autoLoginData.site) {
                    case "1panel":
                        do1panelLogin(autoLoginData)
                        break
                    case "v2raya":
                        doV2rayaLogin(autoLoginData)
                        break
                    case "siyuannote":
                        doSiyuanNoteLogin(autoLoginData)
                        break
                    case "qinglong":
                        doQinglongLogin(autoLoginData)
                        break
                    case "openlist":
                        doOpenListLogin(autoLoginData)
                        break
                }
            }
        }
    }
    window.addEventListener('message', onMessage)

}