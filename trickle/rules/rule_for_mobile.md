When implementing "Save Image" features on mobile web:
- Do NOT rely on `<a download>` or programmatic clicks, as many mobile browsers (especially in-app browsers like WeChat) block them.
- ALWAYS generate the image (e.g., via html2canvas) and display it to the user in an `<img>` tag.
- Instruct the user to "Long press to save" (长按保存图片).