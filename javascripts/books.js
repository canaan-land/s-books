(() => {
  const printUrl = new URL("../print_page/", document.currentScript.src)

  document$.subscribe(() => {
    const article = document.querySelector("article.md-content__inner")
    if (!article || article.querySelector(".book-print")) return

    const printing = location.pathname.replace(/\/?$/, "/") === printUrl.pathname
    const action = document.createElement(printing ? "button" : "a")
    action.className = "book-print md-content__button md-icon"
    action.title = printing ? "列印或另存 PDF" : "全站列印"
    action.setAttribute("aria-label", action.title)
    action.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M18 3H6v4h12m1 5a1 1 0 0 1-1-1 1 1 0 0 1 1-1 1 1 0 0 1 1 1 1 1 0 0 1-1 1m-3 7H8v-5h8m3-6H5a3 3 0 0 0-3 3v6h4v4h12v-4h4v-6a3 3 0 0 0-3-3"/>
    </svg>`
    if (printing) {
      action.onclick = () => window.print()
      article.querySelectorAll("details").forEach(item => item.open = true)
    } else {
      action.href = printUrl.href
    }
    article.prepend(action)

    article.querySelectorAll('img[src*="images/cover/"]').forEach(image => {
      const button = document.createElement("button")
      button.className = "book-cover"
      button.setAttribute("aria-label", "放大封面 " + decodeURIComponent(image.src.split("/").pop().split(".")[0]))
      image.replaceWith(button)
      button.append(image)
      button.onclick = () => {
        const dialog = document.createElement("dialog")
        dialog.className = "book-preview"
        dialog.setAttribute("aria-label", "書籍封面，點擊或按 Esc 關閉")
        dialog.append(image.cloneNode())
        dialog.onclick = () => dialog.close()
        dialog.onclose = () => dialog.remove()
        document.body.append(dialog)
        dialog.showModal()
      }
    })
  })
})()
