import $ from 'jquery'

export function initDataCenter() {
    $(() => {
        const content = $('meta[name="sch-data-center-site"]').attr('content')
        if (content === "SCH-Data-Center") {
            const meta = document.createElement('meta')
            meta.name = 'sch-data-center-script'
            meta.content = JSON.stringify({
                status: true,
                autoLoginSupportSites: ['1panel', 'v2raya', 'siyuannote', 'qinglong', 'openlist'],
                version: "1.0.2"
            })

            document.head.appendChild(meta)
        }
    })
}