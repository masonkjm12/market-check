function createGauge(containerId, symbol) {
    const container = document.getElementById(containerId);
    container.innerHTML = ''; 
    const script = document.createElement('script');
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
        "interval": "1D",
        "width": "100%",
        "height": "100%",
        "isTransparent": true,
        "symbol": symbol,
        "showIntervalTabs": false,
        "locale": "kr",
        "colorTheme": "dark"
    });
    container.appendChild(script);
}

function updateDashboard(ticker) {
    new TradingView.widget({
        "autosize": true,
        "symbol": ticker,
        "interval": "D",
        "theme": "dark",
        "style": "1",
        "locale": "kr",
        "container_id": "tradingview_main"
    });
    createGauge('gauge_stock', ticker);
}

function initMarketWidgets() {
    createGauge('gauge_qqq', 'NASDAQ:QQQ');
    createGauge('gauge_spy', 'AMEX:SPY');

    const heatmapContainer = document.getElementById('heatmap_container');
    const heatmapScript = document.createElement('script');
    heatmapScript.src = "https://s3.tradingview.com/external-embedding/embed-widget-stock-heatmap.js";
    heatmapScript.async = true;
    heatmapScript.innerHTML = JSON.stringify({
        "dataSource": "S&P500",
        "grouping": "sector",
        "blockSize": "market_cap_basic",
        "blockColor": "change",
        "locale": "kr",
        "colorTheme": "dark",
        "width": "100%",
        "height": "100%"
    });
    heatmapContainer.appendChild(heatmapScript);
}

document.addEventListener('DOMContentLoaded', () => {
    initMarketWidgets();
    updateDashboard('NASDAQ:TSLA');

    document.getElementById('searchBtn').addEventListener('click', () => {
        const val = document.getElementById('tickerInput').value.trim().toUpperCase();
        if (val) updateDashboard(val);
    });
});