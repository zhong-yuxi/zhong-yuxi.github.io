(() => {
    const chooser = document.getElementById('stage-1');
    const stage = document.getElementById('stage-2');
    const explorer = stage.querySelector('.stove-explorer');
    const back = document.getElementById('stove-back');
    const stoveImage = document.getElementById('main-enlarged-img');
    const hotspots = document.getElementById('hotspots-container');
    const summary = document.getElementById('stove-motif-summary');
    const title = document.getElementById('stove-motif-title');
    const gallery = document.getElementById('detail-images-container');
    const titles = JSON.parse(document.getElementById('stove-motif-titles').textContent);

    const stoveHotspots = {
        stove1: [
            { id: 'cat', top: '49%', left: '30%' },
            { id: 'kirtimukha', top: '59%', left: '50.5%' }
        ],
        stove2: [
            { id: 'stovegod', top: '43%', left: '51%' }
        ],
        stove3: [
            { id: 'nehulay', top: '50%', left: '42%' },
            { id: 'snow-lion', top: '60%', left: '63%' }
        ]
    };

    const motifPhotos = {
        cat: [[4032, 3024], [4032, 3024], [3024, 4032], [4032, 3024]],
        kirtimukha: [[4032, 3024], [4032, 3024], [5712, 4284], [5712, 4284]],
        stovegod: [[3024, 4032], [3024, 4032], [3024, 4032], [4032, 3024]],
        nehulay: [[3024, 4032], [4032, 3024], [5712, 4284], [4032, 3024]],
        'snow-lion': [[5712, 4284], [4032, 3024], [4032, 3024], [5712, 4284]]
    };

    let selectedStove;
    let selectedMotif;
    let pendingOriginal;

    const showMotif = id => {
        if (selectedMotif === id) return;
        selectedMotif = id;

        title.textContent = titles[id];
        gallery.replaceChildren(...motifPhotos[id].map(([width, height], index) => {
            const photo = document.createElement('img');
            photo.src = new URL(id + (index + 1) + '.webp', stoveImage.src).href;
            photo.className = 'rounded-3';
            photo.alt = titles[id] + ' ' + (index + 1);
            photo.width = width;
            photo.height = height;
            photo.decoding = 'async';
            if (index > 0) photo.loading = 'lazy';
            return photo;
        }));
        summary.hidden = false;
        gallery.hidden = false;
        explorer.classList.add('has-motif');

        for (const circle of hotspots.children) {
            circle.setAttribute('aria-pressed', String(circle.dataset.motif === id));
        }
    };

    const loadOriginal = (stove, previewUrl) => {
        const original = new Image();
        pendingOriginal = original;
        original.src = new URL(stove + '.jpg', previewUrl).href;
        original.decode().then(() => {
            if (pendingOriginal === original) stoveImage.src = original.src;
        }).catch(() => {
            // Keep the visible WebP if the original cannot be loaded.
        });
    };

    for (const choice of chooser.querySelectorAll('.stove-choice')) {
        choice.addEventListener('click', () => {
            const photo = choice.querySelector('img');
            const stove = choice.dataset.stove;

            selectedStove = choice;
            selectedMotif = undefined;
            stoveImage.src = photo.currentSrc || photo.src;
            stoveImage.alt = photo.alt;

            explorer.classList.remove('has-motif');
            hotspots.replaceChildren();
            gallery.replaceChildren();
            gallery.hidden = true;
            summary.hidden = true;

            for (const spot of stoveHotspots[stove]) {
                const circle = document.createElement('div');
                circle.className = 'hotspot-circle';
                circle.style.top = spot.top;
                circle.style.left = spot.left;
                circle.dataset.motif = spot.id;
                circle.tabIndex = 0;
                circle.setAttribute('role', 'button');
                circle.setAttribute('aria-label', titles[spot.id]);
                circle.setAttribute('aria-pressed', 'false');
                circle.setAttribute('aria-controls', gallery.id);
                circle.addEventListener('click', () => showMotif(spot.id));
                circle.addEventListener('keydown', event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        circle.click();
                    }
                });
                hotspots.append(circle);
            }

            chooser.classList.add('d-none');
            stage.classList.remove('d-none');
            back.focus({ preventScroll: true });
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            explorer.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'instant' : 'smooth' });
            loadOriginal(stove, photo.src);
        });
    }

    back.addEventListener('click', () => {
        pendingOriginal = undefined;
        stage.classList.add('d-none');
        chooser.classList.remove('d-none');
        selectedStove.focus({ preventScroll: true });
        window.scrollTo(0, 0);
    });
})();
