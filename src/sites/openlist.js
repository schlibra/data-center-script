import $ from 'jquery'

import {setVueInput, waitElement} from "../lib/element";

export function doOpenListLogin(data) {
    $(async () => {
        const username = await waitElement("input[name=username]")
        const password = await waitElement("input[name=password]")
        setVueInput(username, data.username)
        setVueInput(password, data.password)
        $("button[role=button][type=button]")[1].click()
    })
}