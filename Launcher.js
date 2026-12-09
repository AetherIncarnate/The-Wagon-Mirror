(() => {
    const homeUrl = new URL("/Pages/Home.html", window.location.origin).href;
    const choice = window.prompt("1-Blob\n2-about:blank\n3-Open site\n4-Repository");

    const iframeMarkup = `<iframe src="${homeUrl}" style="position:fixed;inset:0;width:100%;height:100%;border:0"></iframe>`;
    const standalonePage = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Wagon Site</title><style>html,body{height:100%;margin:0}</style></head><body>${iframeMarkup}</body></html>`;

    if (choice === "1") {
        const blobUrl = URL.createObjectURL(new Blob([standalonePage], { type: "text/html" }));
        window.open(blobUrl, "_blank");
    } else if (choice === "2") {
        const tab = window.open("about:blank", "_blank");
        if (tab) {
            tab.document.open();
            tab.document.write(standalonePage);
            tab.document.close();
        }
    } else if (choice === "3") {
        window.open(homeUrl, "_blank");
    } else if (choice === "4") {
        window.open("https://github.com/The-Wagonization/The-Wagon-Site/", "_blank");
    }
})();
