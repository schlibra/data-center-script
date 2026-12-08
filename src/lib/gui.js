import {Pane} from "tweakpane";

export function initGUI() {
    const pane = new Pane({
        title: "设置",
        expanded: true
    })
    const folder1 = pane.addFolder({
        title: "文件夹"
    })
    folder1.addBinding({
        speed: .5
    }, 'speed')
    folder1.addButton({
        title: "按钮",
        label: 'button'
    })
}