let popupWindowId = null;

function openPopupWindow() {
    const menuPageUrl = browser.runtime.getURL("popup.html");
    
    // Check if the popup window already exists
    if (popupWindowId !== null) {
        browser.windows.get(popupWindowId).then(window => {
            // The window exists, bring it to the front
            browser.windows.update(popupWindowId, { focused: true });
        }).catch(err => {
            // The window does not exist, create a new one
            createPopupWindow(menuPageUrl);
        });
    } else {
        // No window ID is stored, create a new popup
        createPopupWindow(menuPageUrl);
    }
}

function createPopupWindow(url) {
    browser.windows.create({
        url: url,
        type: "popup",
        width: 400, 
        height: 600
    }).then(window => {
        // Store the ID of the newly created window
        popupWindowId = window.id;
    });
}

browser.browserAction.onClicked.addListener(() => {
    openPopupWindow();
});


browser.commands.onCommand.addListener(function(command) {
    if (command === "open-my-popup") {
        openPopupWindow();
    }
});

browser.windows.onCreated.addListener(() => {
    browser.runtime.sendMessage({ action: "updatePopup" });
});

browser.windows.onRemoved.addListener((windowId) => {
    // If the closed window is the popup, reset popupWindowId
    if (windowId === popupWindowId) {
        popupWindowId = null;
    }
    browser.runtime.sendMessage({ action: "updatePopup" });
});

