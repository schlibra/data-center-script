import $ from 'jquery'
import { waitElement, setVueInput, setVueCheckbox } from '../lib/element'

export function do1panelLogin(data) {
    $(async () => {
        const usernameInput = await waitElement("input[name=username]")
        const passwordInput = await waitElement("input[name=password]")
        const checkbox = await waitElement("input[type=checkbox]")
        const loginBtn = await waitElement("button.login-button")
        setVueInput(usernameInput, data.username)
        setVueInput(passwordInput, data.password)
        setVueCheckbox(checkbox, true)
        loginBtn.click()
    })
}