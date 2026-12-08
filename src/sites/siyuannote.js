import $ from 'jquery'

export function doSiyuanNoteLogin(data) {
    $(() => {
        $("input#authCode").val(data.password)
        $("button.b3-button").click()
    })
}