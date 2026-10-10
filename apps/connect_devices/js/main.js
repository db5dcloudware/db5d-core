document.addEventListener('DOMContentLoaded', function () {
    const vesselOrigin = window.location.origin;

    // Talk URL (Dynamic to current vessel)
    const talkTargetUrl = vesselOrigin + '/apps/spreed/';
    const talkContainer = document.getElementById('qrcode-talk');
    if (talkContainer && typeof QRCode !== 'undefined') {
        new QRCode(talkContainer, {
            text: talkTargetUrl,
            width: 140,
            height: 140,
            colorDark: '#0f172a',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.M
        });
    }

    // Notes URL (Dynamic to current vessel)
    const notesTargetUrl = vesselOrigin + '/apps/notes/';
    const notesContainer = document.getElementById('qrcode-notes');
    if (notesContainer && typeof QRCode !== 'undefined') {
        new QRCode(notesContainer, {
            text: notesTargetUrl,
            width: 140,
            height: 140,
            colorDark: '#0f172a',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.M
        });
    }

    // Copy to clipboard handlers
    document.querySelectorAll('.copy-btn').forEach(button => {
        button.addEventListener('click', function () {
            const textToCopy = this.getAttribute('data-copy') || vesselOrigin;
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalText = this.innerText;
                this.innerText = 'Copied! ✓';
                this.style.background = '#10b981';
                this.style.color = '#ffffff';
                setTimeout(() => {
                    this.innerText = originalText;
                    this.style.background = '';
                    this.style.color = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        });
    });
});
