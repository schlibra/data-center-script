import $ from 'jquery'
export function waitElement(selector, timeout = 3000) {
    return new Promise(resolve => {
        const start = Date.now()
        const timer = setInterval(() => {
            const el = $(selector)[0]
            if (el) {
                clearInterval(timer)
                resolve(el)
            }
            if (Date.now() - start > timeout) {
                clearInterval(timer)
                resolve(null)
            }
        }, 50)
    })
}

export function setVueInput(dom, text) {
    const originSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
    originSetter.call(dom, text)
    // $el.val(text)
    dom.dispatchEvent(new Event('input', {bubbles: true}))
    dom.dispatchEvent(new InputEvent('change', {
        bubbles: true,
        cancelable: true,
        inputType: 'insertText'
    }))
}
export function setVueCheckbox(dom, checked) {
    const originSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'checked').set
    originSetter.call(dom, checked)
    // dom.checked = checked
    dom.dispatchEvent(new Event('input', {bubbles: true}))
    dom.dispatchEvent(new Event('change', {bubbles: true}))
}