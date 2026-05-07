document.addEventListener('DOMContentLoaded', () => {
    // Input elements
    const inputs = {
        partnerName: document.getElementById('partner-name-input'),
        country: document.getElementById('country-input'),
        level: document.getElementById('level-input'),
        contributor: document.getElementById('contributor-input'),
        passport: document.getElementById('passport-input')
    };

    // Preview elements
    const previews = {
        partnerName: document.getElementById('partner-name-preview'),
        country: document.getElementById('country-preview'),
        level: document.getElementById('level-preview'),
        contributor: document.getElementById('contributor-preview'),
        passport: document.getElementById('passport-preview')
    };

    // Synchronization
    Object.keys(inputs).forEach(key => {
        inputs[key].addEventListener('input', (e) => {
            previews[key].textContent = e.target.value;
        });
    });

    // Photo Upload
    const photoInput = document.getElementById('partner-photo');
    const photoDropzone = document.getElementById('photo-dropzone');
    const photoPreviewContainer = document.getElementById('photo-preview-container');
    const photoPreview = document.getElementById('photo-preview');
    const photoPlaceholder = photoPreviewContainer.querySelector('.photo-placeholder');

    photoDropzone.addEventListener('click', () => photoInput.click());
    photoPreviewContainer.addEventListener('click', () => photoInput.click());

    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                photoPreview.src = event.target.result;
                photoPreview.style.display = 'block';
                photoPlaceholder.style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });

    // PDF Generation
    const printBtn = document.getElementById('print-btn');
    const bondPreview = document.getElementById('bond-preview');

    printBtn.addEventListener('click', async () => {
        const { jsPDF } = window.jspdf;
        
        printBtn.disabled = true;
        printBtn.textContent = 'Generating PDF...';

        try {
            // Options for html2canvas
            const canvas = await html2canvas(bondPreview, {
                scale: 3, // Higher scale for better PDF quality
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/jpeg', 1.0);
            
            // Create PDF (Landscape A4)
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'px',
                format: [1000, 700] // Match our certificate dimensions
            });

            pdf.addImage(imgData, 'JPEG', 0, 0, 1000, 700);
            
            const fileName = `Bond_${inputs.partnerName.value || 'Certificate'}.pdf`;
            pdf.save(fileName);

        } catch (error) {
            console.error('PDF Generation Error:', error);
            alert('Failed to generate PDF. Please try again.');
        } finally {
            printBtn.disabled = false;
            printBtn.textContent = 'Generate & Print PDF';
        }
    });
});
