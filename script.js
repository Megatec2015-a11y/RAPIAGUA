document.addEventListener('DOMContentLoaded', () => {
    // 1. Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // 3. Calculator Logic
    const volumeSlider = document.getElementById('volume-slider');
    const volumeValue = document.getElementById('volume-value');
    const usageSelect = document.getElementById('usage-select');
    const zoneSelect = document.getElementById('zone-select');
    
    // Result displays
    const priceDisplay = document.getElementById('estimated-price');
    const detailVolume = document.getElementById('detail-volume');
    const detailUsage = document.getElementById('detail-usage');
    const detailZone = document.getElementById('detail-zone');
    const whatsappBtn = document.getElementById('whatsapp-btn');

    // Phone number for WhatsApp order (Peru code +51)
    const phoneWhatsApp = "51927800962";

    const basePricePerM3 = 60; // S/. 60 por m3 (agua no tratada)

    function calculatePrice() {
        const volume = parseInt(volumeSlider.value);
        let usageText = usageSelect.options[usageSelect.selectedIndex].text;
        let zoneText = zoneSelect.options[zoneSelect.selectedIndex].text;
        
        let usagePriceMultiplier = 1.0;
        let zoneDeliveryFee = 30;

        // Custom pricing multipliers based on usage
        switch(usageSelect.value) {
            case 'agricola':
                usagePriceMultiplier = 1.0; // Riego sin recargo
                break;
            case 'construccion':
                usagePriceMultiplier = 1.2; // Obras (aditivos/mantenimiento extra)
                break;
            case 'piscinas':
                usagePriceMultiplier = 1.1; // Llenado de piscinas (llenado continuo)
                break;
            case 'industrial':
                usagePriceMultiplier = 1.25; // Industrial (procesos específicos)
                break;
        }

        // Delivery fee based on zone
        switch(zoneSelect.value) {
            case 'urbana':
                zoneDeliveryFee = 30;
                break;
            case 'periferica':
                zoneDeliveryFee = 50;
                break;
            case 'rural':
                zoneDeliveryFee = 80;
                break;
        }

        // Calculate subtotal
        let subtotalWater = volume * basePricePerM3 * usagePriceMultiplier;
        
        // Volume discounts
        if (volume >= 15) {
            subtotalWater *= 0.9; // 10% descuento por volumen
        } else if (volume >= 10) {
            subtotalWater *= 0.95; // 5% descuento por volumen
        }

        const totalPrice = Math.round(subtotalWater + zoneDeliveryFee);

        // Update UI
        priceDisplay.textContent = `S/. ${totalPrice}`;
        volumeValue.textContent = volume;
        
        detailVolume.textContent = `${volume} m³ (${volume * 1000} Litros)`;
        detailUsage.textContent = usageText;
        detailZone.textContent = zoneText;

        // Update WhatsApp link message
        const message = encodeURIComponent(
            `*NUEVO PEDIDO - RAPIAGUA*\n\n` +
            `Hola Rapiagua, deseo solicitar un servicio de cisterna de agua no tratada con los siguientes detalles:\n\n` +
            `💧 *Volumen:* ${volume} m³ (${volume * 1000} Litros)\n` +
            `🏗️ *Uso destinado:* ${usageText}\n` +
            `📍 *Zona de entrega:* ${zoneText}\n` +
            `💰 *Precio Estimado:* S/. ${totalPrice}.00\n\n` +
            `Por favor, confirmar disponibilidad para entrega inmediata.`
        );

        whatsappBtn.href = `https://wa.me/${phoneWhatsApp}?text=${message}`;
    }

    if (volumeSlider && usageSelect && zoneSelect) {
        volumeSlider.addEventListener('input', calculatePrice);
        usageSelect.addEventListener('change', calculatePrice);
        zoneSelect.addEventListener('change', calculatePrice);
        
        // Initial calculation
        calculatePrice();
    }

    // 4. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const activeItem = document.querySelector('.faq-item.active');
            if (activeItem && activeItem !== item) {
                activeItem.classList.remove('active');
            }
            item.classList.toggle('active');
        });
    });
});
