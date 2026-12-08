import $ from 'jquery'
import {setVueInput, waitElement} from "../lib/element";

export function doQinglongLogin(data) {
    $(async () => {
        const username = await waitElement("input#username")
        const password = await waitElement("input#password")
        setVueInput(username, data.username)
        setVueInput(password, data.password)
        $("button[type=submit]").click()
    })
}