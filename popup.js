document.addEventListener('DOMContentLoaded', async () => {
    try {
        console.log('Script loaded');
        const squareWidth = 100;
        const columns = 4;
        const spacing = 10;
        const padding = 10;

        const windowWidth = columns * squareWidth + (columns-1) * spacing + columns*spacing;
        const currentWindow = await browser.windows.getCurrent();
        await browser.windows.update(currentWindow.id, {width: windowWidth});
        
        const trimmedWidth = squareWidth - 2*padding;

        const grid = document.getElementById('windowGrid');
        grid.style.display = 'grid';
        grid.style.gridTemplateColumns = `repeat(${columns}, ${squareWidth}px)`;
        grid.style.gridGap = `${spacing}px`;
        grid.style.fontFamily = "'Roboto', sans-serif";

        const specialWindows = [
            { keyword: "Keep", color: "#FFF2CC", position: 0 },
            { keyword: "Calendar", color: "#FCE5CD", position: 1 },
            { keyword: "Gmail", color: "#F4CCCC", position: 2 },
            { keyword: "YouTube", color: "#E06666", position: 3 },
            { keyword: "Msg", color: "#C9DAF8", position: 4 },
            { keyword: "LLMs", color: "#D9D2E9", position: 5 },
            { keyword: "Data Sci", color: "#EAD1DC", position: 6 },
            { keyword: "Random Projects", color: "#B7B7B7", position: 7 },
            { keyword: "Logs", color: "#FFD966", position: 8 },
            { keyword: "Admin", color: "#6FA8DC", position: 9 },
            { keyword: "Amazon", color: "#d8c382", position: 10 }
        ];

        function getSpecialWindowInfo(title) {
            console.log('Checking title:', title);
            for (const sw of specialWindows) {
                console.log(`Checking against keyword: ${sw.keyword}`);
                if (title.toLowerCase().includes(sw.keyword.toLowerCase())) {
                    const titleLength = title.length;
                    const keywordLength = sw.keyword.length;
                    console.log(`Title length: ${titleLength}, Keyword length: ${keywordLength}`);
                    if (titleLength >= keywordLength + 2 && titleLength <= keywordLength + 5) {
                        console.log('Match found:', sw);
                        return sw;
                    }
                }
            }
            console.log('No match found');
            return undefined;
        }

        function updateGrid() {
            console.log('Updating grid');
            grid.innerHTML = ''; // Clear existing content
            browser.windows.getAll({populate: true, windowTypes: ["normal"]}).then(windows => {
                console.log('All windows:', windows);
                const sortedWindows = windows
                    .filter(win => win.id !== currentWindow.id)
                    .map(win => {
                        const firstTab = win.tabs[0];
                        const title = firstTab.title;
                        const specialInfo = getSpecialWindowInfo(title);
                        return { window: win, specialInfo: specialInfo };
                    })
                    .sort((a, b) => {
                        if (a.specialInfo && b.specialInfo) return a.specialInfo.position - b.specialInfo.position;
                        if (a.specialInfo) return -1;
                        if (b.specialInfo) return 1;
                        return 0;
                    });

                console.log('Sorted windows:', sortedWindows);

                sortedWindows.forEach(item => {
                    const { window: win, specialInfo } = item;
                    let title = win.tabs[0].title.replace(/[<>]/g, '');
                    const box = createStyledBox(title, win.id, specialInfo ? specialInfo.color : '#d9d9d9');
                    grid.appendChild(box);
                });
            });
        }

        function createStyledBox(titleText, windowId, backgroundColor) {
            console.log('Creating box for', titleText, 'with color', backgroundColor);
            const box = document.createElement('div');
            box.style.width = `${trimmedWidth}px`;
            box.style.height = `${trimmedWidth}px`;
            box.style.backgroundColor = backgroundColor;
            box.style.display = 'flex';
            box.style.justifyContent = 'center';
            box.style.alignItems = 'center';
            box.style.wordBreak = 'break-word';
            box.style.borderRadius = '7px';
            box.style.flexDirection = 'column';
            box.style.boxShadow = '0 0 15px rgba(0, 0, 0, 0.05)';
            box.style.padding = `${padding}px`;
            box.style.overflow = 'hidden';
            box.style.position = 'relative';
            
            const textContent = document.createElement('div');
            textContent.style.width = '100%';
            textContent.style.height = '100%';
            textContent.style.display = 'flex';
            textContent.style.flexDirection = 'column';
            textContent.style.justifyContent = 'center';
            textContent.style.alignItems = 'center';
            textContent.style.textAlign = 'center';
            textContent.style.overflow = 'hidden';

            // Add line break after emoji
            const emojiMatch = titleText.match(/^([^IA][^a-zA-Z0-9_\s]*)\s/);
            if (emojiMatch) {
                const emoji = emojiMatch[1];
                const restOfTitle = titleText.slice(emoji.length).trim();
                const emojiElement = document.createElement('div');
                emojiElement.style.fontSize = '1.5em';
                emojiElement.style.lineHeight = '1.2';
                emojiElement.textContent = emoji;
                
                const titleElement = document.createElement('div');
                titleElement.style.fontSize = '1em';
                titleElement.style.lineHeight = '1.2';
                titleElement.style.marginTop = '5px';
                titleElement.textContent = restOfTitle;

                textContent.appendChild(emojiElement);
                textContent.appendChild(titleElement);
            } else {
                textContent.style.fontSize = '1em';
                textContent.style.lineHeight = '1.2';
                textContent.textContent = titleText;
            }
            
            box.appendChild(textContent);
            
            box.addEventListener('click', () => {
                browser.windows.update(windowId, {focused: true});
            });
            
            return box;
        }

        updateGrid();

        // Re-render the grid (without reloading the page) when windows open/close.
        // A full page reload would re-run the one-time window resize above and
        // snap the window back to its computed width/position.
        browser.runtime.onMessage.addListener((message) => {
            if (message.action === "updatePopup") {
                updateGrid();
            }
        });

        // Refresh the grid every 60 seconds
        setInterval(updateGrid, 60000);
        
    } catch (error) {
        console.error('Error encountered:', error);
    }
});