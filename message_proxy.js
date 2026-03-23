async function processMessage(detail) {
    return new Promise((resolve, reject) => {
        chrome.runtime.sendMessage({
            type: detail.type,
            body: detail.body,
        }, (response) => {
            if (chrome.runtime.lastError) {
                return reject(chrome.runtime.lastError);
            }
            resolve(response);
        });
    })
}

document.addEventListener('response', async (event) => {
    const { detail } = event;
    const responseData = await processMessage(detail);
    const responseEvent = new CustomEvent('responseReceived', {
        detail: detail.requestId.concat(responseData)
    });
    document.dispatchEvent(responseEvent);
});

chrome.runtime.onMessage.addListener((message) => {
    if (message.type !== "CONSOLE_LOG") return;
    const d = message.data;
    console.groupCollapsed("[WidevineProxy2] KEYS");
    console.log("URL:", d.url);
    console.log("PSSH:", d.pssh);
    console.log("KEYS:", d.keys);
    console.log("Date:", d.date);
    if (d.manifests.length > 0) {
        d.manifests.forEach((m) => {
            console.log("Manifest:", m.manifest);
            console.log("CMD:", m.cmd);
        });
    } else {
        console.log("Manifest:", "N/A");
        console.log("CMD:", "N/A");
    }
    console.groupEnd();
});
