document.addEventListener('DOMContentLoaded', () => {
    const markdownInput = document.getElementById('markdown-input');
    const convertBtn = document.getElementById('convert-btn');
    const textOutput = document.getElementById('text-output');
    const copyBtn = document.getElementById('copy-btn');

    convertBtn.addEventListener('click', () => {
        const markdownText = markdownInput.value;
        // A simple approach to remove markdown formatting.
        // This can be improved with a more robust library if needed.
        const plainText = markdownText
            // Remove headers
            .replace(/^#+\s/gm, '')
            // Remove bold and italics
            .replace(/(\*\*|__)(.*?)\1/g, '$2')
            .replace(/(\*|_)(.*?)\1/g, '$2')
            // Remove strikethrough
            .replace(/~~(.*?)~~/g, '$1')
            // Remove inline code
            .replace(/`(.*?)`/g, '$1')
            // Remove images
            .replace(/!\[(.*?)\]\((.*?)\)/g, '$1')
            // Remove links
            .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
            // Remove list items
            .replace(/^\s*[\-\*]\s/gm, '')
            // Remove blockquotes
            .replace(/^>\s/gm, '')
            // Remove horizontal rules
            .replace(/^-{3,}/gm, '')
            // Remove code blocks
            .replace(/```[\s\S]*?```/g, '');

        textOutput.value = plainText.trim();
    });

    copyBtn.addEventListener('click', () => {
        textOutput.select();
        document.execCommand('copy');
        copyBtn.textContent = '已复制!';
        setTimeout(() => {
            copyBtn.textContent = '复制';
        }, 2000);
    });
});