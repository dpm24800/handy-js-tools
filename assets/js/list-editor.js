// Function to process the file input and replace * with -
function processMarkdown(content) {
    return content.replace(/^(\s*)\* /gm, '$1- '); // Replace * with - for unordered list items
}

// Handle file upload
document.getElementById('fileInput').addEventListener('change', function (event) {
    const file = event.target.files[0];
    if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
        const content = e.target.result;
        const processedContent = processMarkdown(content);
        displayProcessedContent(processedContent);
    };
    reader.readAsText(file);
    }
});

// Handle manual input
document.getElementById('processButton').addEventListener('click', function () {
    const content = document.getElementById('textarea').value;
    const processedContent = processMarkdown(content);
    displayProcessedContent(processedContent);
});

// Display processed content and show the download link
function displayProcessedContent(content) {
    const outputTextarea = document.getElementById('outputTextarea');
    const downloadLink = document.getElementById('downloadLink');

    outputTextarea.value = content;
    downloadLink.style.display = 'inline-block';

    // Set up the download link
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    downloadLink.href = url;
}