// ==UserScript==
// @name         Twitter/X 屏蔽互fo账号
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  在推特信息流中屏蔽用户名中包含「互fo」的账号推文
// @author       you
// @match        https://twitter.com/*
// @match        https://x.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const KEYWORD = '互fo';

    // 判断该推文是否需要屏蔽
    function shouldBlockTweet(article) {
        if (!article) return false;

        const text = (article.textContent || '').toLowerCase();
        return text.includes(KEYWORD.toLowerCase());
    }

    // 隐藏推文
    function hideTweet(article) {
        if (!article) return;
        article.style.display = 'none';
    }

    // 扫描当前页面的所有推文
    function scanTweets() {
        const tweets = document.querySelectorAll('article[data-testid="tweet"], article[role="article"]');
        tweets.forEach(article => {
            if (shouldBlockTweet(article)) {
                hideTweet(article);
            }
        });
    }

    // 使用 MutationObserver 监听新推文加载
    function observeTimeline() {
        const target = document.body;
        if (!target) return;

        const observer = new MutationObserver(mutations => {
            for (const m of mutations) {
                m.addedNodes.forEach(node => {
                    if (!(node instanceof HTMLElement)) return;

                    // 如果新增的是推文本身
                    if (node.matches && node.matches('article[data-testid="tweet"], article[role="article"]')) {
                        if (shouldBlockTweet(node)) hideTweet(node);
                    } else {
                        // 或者推文在子节点里
                        const articles = node.querySelectorAll?.('article[data-testid="tweet"], article[role="article"]');
                        articles && articles.forEach(article => {
                            if (shouldBlockTweet(article)) hideTweet(article);
                        });
                    }
                });
            }
        });

        observer.observe(target, {
            childList: true,
            subtree: true,
        });
    }

    // 初次执行
    scanTweets();
    observeTimeline();

    // 保险起见，定时再扫一遍
    setInterval(scanTweets, 5000);
})();
