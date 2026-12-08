import $ from 'jquery'
import { waitElement, setVueInput } from '../lib/element'
export function doV2rayaLogin(data) {
    $(async () => {
        const username = await waitElement("input[name='username']")
        const password = await waitElement("input[name='password']")
        const loginBtn = await waitElement("button[type=button]:contains('登录')")
        setVueInput(username, data.username)
        setVueInput(password, data.password)
        loginBtn.click()
    })
}