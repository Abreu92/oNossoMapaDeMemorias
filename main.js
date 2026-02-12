// main.js
// - Initializes a Leaflet map centered on Portugal
// - Adds heart pins at special locations

// Initialize the map centered on Portugal
const map = L.map('map', {
    // scrollWheelZoom: false // Allow scroll zoom
}).setView([39.3999, -8.2245], 7); // Portugal

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Custom heart icon
const heartIcon = L.icon({
    iconUrl: 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/icons/heart-fill.svg',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
    className: 'memory-icon-heart'
});

// Envelope button logic
document.addEventListener('DOMContentLoaded', function () {
    const envelopeBtn = document.getElementById('envelope-btn');
    const envelopeOverlay = document.getElementById('envelope-overlay');
    const closeEnvelope = document.getElementById('close-envelope');
    if (envelopeBtn && envelopeOverlay && closeEnvelope) {
        envelopeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            envelopeOverlay.style.display = 'flex';
        });
        closeEnvelope.addEventListener('click', (e) => {
            e.stopPropagation();
            envelopeOverlay.style.display = 'none';
        });
        envelopeOverlay.addEventListener('click', (e) => {
            if (e.target === envelopeOverlay) {
                envelopeOverlay.style.display = 'none';
            }
        });
    }
});
const locations = [
    {
        name: 'Parque das Nações',
        lat: 38.7686,
        lng: -9.0944,
        description: 'Onde as nossas memórias começaram.',
        images: [
            { src: 'ImagesParque/PrimeiroAbraco.jpeg', caption: 'O nosso primeiro abraço.' },
            { src: 'ImagesParque/SoCurtir.jpeg', caption: 'As primeiras macacadas.' },
            { src: 'ImagesParque/PrimeiroSushi.jpeg', caption: 'O nosso primeiro sushi juntos.' },
            { src: 'ImagesParque/Beijo.jpeg', caption: 'A foto que eu tanto gostei e gosto.' },
            { src: 'ImagesParque/PrimeiroAnel.jpeg', caption: 'O primeiro anel a sério que te dei.' },
            { src: 'ImagesParque/Miradouro.jpeg', caption: 'A vez que fomos ao miradouro e achamos aquilo demasiado chique.' },
            { src: 'ImagesParque/Divertida.jpeg', caption: 'Só porque acho que somos uns cuties nesta foto.' },
        ]
    },
    {
        name: 'Vila Nova de Milfontes',
        lat: 37.7242,
        lng: -8.7820,
        description: 'As nossas primeiras férias juntos.',
        images: [
            { src: 'ImagesMilfontes/Caminho.jpeg', caption: 'Nós a caminho das nossas primeiras férias juntos, em Milfontes.' },
            { src: 'ImagesMilfontes/Pizza.jpeg', caption: 'A pizza maravilhosa do Italiano.' },
            { src: 'ImagesMilfontes/Carbonara.jpeg', caption: 'E a primeira refeição feita por nós, uma bela carbonara.' },
            { src: 'ImagesMilfontes/IdaPraia1.jpeg', caption: 'E assim que chegamos...' },
            { src: 'ImagesMilfontes/IdaPraia2.jpeg', caption: '... Fomos logo aproveitar a praia.' },
            { src: 'ImagesMilfontes/BeberPraia.jpeg', caption: 'E beber XD.' },
            { src: 'ImagesMilfontes/Praia.jpeg', caption: 'Desde as idas ás praias.' },
            { src: 'ImagesMilfontes/MaosAreia.jpeg', caption: 'Ás nossas mãos na areia.' },
            { src: 'ImagesMilfontes/OmbroDeslocado.jpeg', caption: 'E ao susto do ombro deslocado😂' },
            { src: 'ImagesMilfontes/Mascara.jpeg', caption: 'As fantásticas skincares que fizemos.' },
            { src: 'ImagesMilfontes/Sushi1.jpeg', caption: 'E o melhor sushi que comemos, ainda mais na praia.' },
            { src: 'ImagesMilfontes/Sushi2.jpeg', caption: 'Claramente o nosso spot favorito para comer sushi.' },
            { src: 'ImagesMilfontes/Josefina.jpeg', caption: 'E um brinde á Josefina, NUNCA SERÁ ESQUECIDA.' },
            { src: 'ImagesMilfontes/CarrinhosDeChoque.jpeg', caption: 'As idas aos carrinhos bêbados.' },
            { src: 'ImagesMilfontes/Bar.jpeg', caption: 'E as idas e dinheiro gasto em bares quase todas as noites.' },
            { src: 'ImagesMilfontes/Oculos18.jpeg', caption: 'E a tua noite de aniversário.' },
            { src: 'ImagesMilfontes/Noite18.jpeg', caption: 'Onde esta foto claramente diz tudo XD.' },
            { src: 'ImagesMilfontes/ComidaAniversario.jpeg', caption: 'E o belo lanche.' },
            { src: 'ImagesMilfontes/Sogros.jpeg', caption: 'Family picture timeeeeee.' },
            { src: 'ImagesMilfontes/AniversarioPraia.jpeg', caption: 'Claramente um belo dia de anos passado na praia.' },
            { src: 'ImagesMilfontes/Foto18.jpeg', caption: 'Foi um dia fantástico, e sou grato por ter estado presente nos teus 18 anos.' },
            { src: 'ImagesMilfontes/CoisasFeitas.jpeg', caption: 'Um verão que nos deixou muitas memórias.' },
            { src: 'ImagesMilfontes/PorDoSol.jpeg', caption: 'O por do sol que tanto tentamos ver as férias todas.' },
            { src: 'ImagesMilfontes/BeijoPraia.jpeg', caption: 'Por todos os beijos na praia.' },
            { src: 'ImagesMilfontes/BeijoPorDoSol.jpeg', caption: 'E ao por do sol.' }
        ]
    },
    {
        name: 'Estádio da Luz',
        lat: 38.7527,
        lng: -9.1847,
        description: 'Estádio da luz, o maior de Portugallllllllll!',
        images: [
            { src: 'ImagesLuz/fotoTres.jpeg', caption: 'A primeira vez que te levei a ver o Benfica, contra o feyenoord.' },
            { src: 'ImagesLuz/fotoOtamendi.jpeg', caption: 'E quando tiraste uma foto com o Otamendi ao lado hahhaha.' },
            { src: 'ImagesLuz/copoOtamendi.jpeg', caption: 'Ou quando eu consegui arranjar o copo do Otamendi para ti.' },
            { src: 'ImagesLuz/Batatas.jpeg', caption: 'E as batatas fabulosas e fantasticas e deliciosas gostosasssssssssss.' },
            { src: 'ImagesLuz/dentroEstadio.jpeg', caption: 'Uma foto tua com a vista mais bonita do mundoooo.' },
            { src: 'ImagesLuz/foto.jpeg', caption: 'Nós a vadiarmos pelo estádio da luz ehehehhe.' },
            { src: 'ImagesLuz/fotoDois.jpeg', caption: 'Ir a jogos contigo é o date mais completo da minha vida.' },
            { src: 'ImagesLuz/naTochada.jpeg', caption: 'No meio da tochadaaaaaa.' },
            { src: 'ImagesLuz/photobooth.jpeg', caption: 'Os 3€ mais bem gastos da nossa vida.' },
            { src: 'ImagesLuz/bife.jpeg', caption: 'O bife maravilhoso que comemos no estádio da luz.' },
            { src: 'ImagesLuz/champions.jpeg', caption: 'Até já podes dizer tiraste fotos com as taças da champions do Benfica.' },
            { src: 'ImagesLuz/fotoPreferida.jpeg', caption: 'E como se não pudesse faltar, a minha foto preferida de nós.' }
        ]
    },
    {
        name: 'Moita',
        lat: 38.6500,
        lng: -8.9900,
        description: 'Na minha zona.',
        images: [
            { src: 'ImagesMoita/PorDoSol.jpeg', caption: 'O nosso primeiro por do sol juntos na minha casa.' },
            { src: 'ImagesMoita/Dormir.jpeg', caption: 'Tu a dormires bem fofinha.' },
            { src: 'ImagesMoita/Cafe.jpeg', caption: 'Bem de boa no café do parque.' },
            { src: 'ImagesMoita/CabeloCoisado.jpeg', caption: 'Amor??? O que se passou aqui?????.' },
            { src: 'ImagesMoita/Nochao.jpeg', caption: 'Só porque gostas desta foto.' },
            { src: 'ImagesMoita/Action.jpeg', caption: 'Hot couple sentados á porta do action.' },
            { src: 'ImagesMoita/FestaMoita.jpeg', caption: 'Bem malucinhos na festa da Moita.' },
            { src: 'ImagesMoita/Kanguru.jpeg', caption: 'Bem chill no Kanguro.' },
            { src: 'ImagesMoita/Assumir.jpeg', caption: 'E esta foi a foto com que me assumiste na principal.' },
            { src: 'ImagesMoita/RodaGigante.jpeg', caption: 'Bem fofis na roda gigante da Moita com o Filipe.' },
            { src: 'ImagesMoita/0.5.jpeg', caption: 'One funny picture.' },
            { src: 'ImagesMoita/Ferida.jpeg', caption: 'E o momento que nem durou 5 minutos eu chegar a casa hahaha.' },
            { src: 'ImagesMoita/AnoNovo.jpeg', caption: 'Nós bem lindos no ano novo.' },
            { src: 'ImagesMoita/Cavalos.jpeg', caption: 'Tu a admirares os cavalos.' },
            { src: 'ImagesMoita/Fondue.jpeg', caption: 'No primeiro jantar fora com toda a minha familia.' },
            { src: 'ImagesMoita/Pijama.jpeg', caption: 'Bem fofis a dormir.' },
            { src: 'ImagesMoita/Lucky.jpeg', caption: 'E como não podia faltar, os dois amores da minha vida.' }
        ]
    },
    {
        name: 'Montijo',
        lat: 38.7067,
        lng: -8.9736,
        description: 'On the way para a nossa primeira ida ao cinema.',
        images: [
            { src: 'ImagesMontijo/Algodao.jpeg', caption: 'O algodão doce espetacular e lindo que nós compramos.' },
            { src: 'ImagesMontijo/AlgodaoEngracado.jpeg', caption: 'Uhmmmmmm... Pois.' },
            { src: 'ImagesMontijo/Cinema.jpeg', caption: 'Nós bem de boa no cinema.' }
        ]
    },
    {
        name: 'Wonderland',
        lat: 38.7300,
        lng: -9.1520,
        description: 'O nosso Natal mágico na Wonderland Lisboa.',
        images: [
            { src: 'ImagesWonderland/Entrada.jpeg', caption: 'A tua foto bem aesthetic á entrada.' },
            { src: 'ImagesWonderland/Pinacolada.jpeg', caption: 'A bela Pinacolada que bebemos, depois da mulher me fazer mostrar o CC para provar que eu tinha 18 anos😂.' },
            { src: 'ImagesWonderland/Hamburger.jpeg', caption: 'O hamburger deliciosooooooooooo que comemos (sendo que o teu era melhor).' },
            { src: 'ImagesWonderland/AposHamburger.jpeg', caption: 'Nós a sermos bem fofis após termos enfardado aqueles hamburgeres.' },
            { src: 'ImagesWonderland/BemFofis.jpeg', caption: 'A explorarmos a Wonderland.' },
            { src: 'ImagesWonderland/RodaGigante.jpeg', caption: 'E o tempo que ficamos a espera para irmos á roda gigante.' }
        ]
    },
    {
        name: 'Belém',
        lat: 38.6956,
        lng: -9.2066,
        description: 'O nosso passeio á benfiquistas por Belém.',
        images: [
            { src: 'ImagesBelem/Nos.jpeg', caption: 'Nós a caminho do maravilhoso Sushi em Belém.' },
            { src: 'ImagesBelem/Sushi.jpeg', caption: 'Chegamos e começamos a dar despezas ao rodizzio.' },
            { src: 'ImagesBelem/Sushi2.jpeg', caption: 'E mais...' },
            { src: 'ImagesBelem/Sushi3.jpeg', caption: 'E mais ainda...' },
            { src: 'ImagesBelem/Sushi4.jpeg', caption: 'Só temos um lema: Live, Love sushi.' },
            { src: 'ImagesBelem/GrupoJDM.jpeg', caption: 'E assim começou o nosso passeio.' },
            { src: 'ImagesBelem/GrupoJDMfim.jpeg', caption: 'E assim acabou.' },
            { src: 'ImagesBelem/JDM.jpeg', caption: 'E por último mas não menos importante, uma foto com o nosso presidente.' }
        ]
    },
    {
        name: 'Alenquer',
        lat: 39.0532,
        lng: -9.0087,
        description: 'Exploring the charming streets and hills of Alenquer.',
        images: [
            { src: 'ImagesAlenquer/Benny.jpeg', caption: 'Eu com o bennyzão.' },
            { src: 'ImagesAlenquer/Espelho.jpeg', caption: 'A primeira noite que passámos na tua casa.' },
            { src: 'ImagesAlenquer/Cachecois.jpeg', caption: 'E a noite que o teu quarto começou a ganhar cores.' },
            { src: 'ImagesAlenquer/Remodelar.jpeg', caption: 'Remodelação atrás de remodelação.' },
            { src: 'ImagesAlenquer/Batatas.jpeg', caption: 'Cada jantar que fizemos.' },
            { src: 'ImagesAlenquer/Beijo.jpeg', caption: 'A cada beijo que demos.' },
            { src: 'ImagesAlenquer/VodkaPreta.jpeg', caption: 'E por todas as vodkas que bebemos.' },
            { src: 'ImagesAlenquer/Garrafas.jpeg', caption: 'Poisssss... Eu estava bem nesta noite 🤣.' },
            { src: 'ImagesAlenquer/Ghostface.jpeg', caption: 'E o nosso primeiro halloween juntos.' },
            { src: 'ImagesAlenquer/Halloween.jpeg', caption: 'Mais as bebedeiras no parque da vila.' },
            { src: 'ImagesAlenquer/AlmaDoVinho.jpeg', caption: 'e alma do vinho, que também nos deu grandes momentos e bebedeiras.' },
            { src: 'ImagesAlenquer/FogoArtificio.jpeg', caption: 'E a abertura do presépio de natal.' },
            { src: 'ImagesAlenquer/Flores.jpeg', caption: 'E dos momentos mais especiais, o nosso primeiro aniversário, de um ano.' },
            { src: 'ImagesAlenquer/FotoPreferida.jpeg', caption: 'E só deixar aqui a minha foto favorita nossa.' }
        ]
    },
    {
        name: 'Almada',
        lat: 38.6766,
        lng: -9.1651,
        description: 'O nosso primeiro passeio.',
        images: [
            { src: 'ImagesAlmada/ChegarAlmada.jpeg', caption: 'A tentar encontrar um sitio para comer ao pé do Cristo Rei.' },
            { src: 'ImagesAlmada/Italiano.jpeg', caption: 'O nosso almoço italiano que estava fabuloso.' },
            { src: 'ImagesAlmada/SpotAlmada.jpeg', caption: 'O spot que eu disse que era fixe e nos custou tanto a chegar e voltar naquele calor de 40 graus.' },
            { src: 'ImagesAlmada/ACaminhoCristo.jpeg', caption: 'Aqui já estavamos a voltar, quase a nos arrastar até ao Cristo Rei.' },
            { src: 'ImagesAlmada/ChillarComCristo.jpeg', caption: 'Aqui já estavamos a chillar com o Cristo Rei, com uma bela vista.' },
            { src: 'ImagesAlmada/CristoRei.jpeg', caption: 'Só porque eu sou um bom fotografo e queria adicionar esta foto linda.' },
            { src: 'ImagesAlmada/BocaChocolate.jpeg', caption: 'Eu com a boca cheia de chocolate após termos comido aquele gelado, que me fez passar tão mal a volta a casa.' },
        ]
    },
    {
        name: 'Terreiro do Paço',
        lat: 38.7078,
        lng: -9.1366,
        description: 'Os passeios por Lisboa, que também nunca falharam.',
        images: [
            { src: 'ImagesTerreio/TerreioBeira.jpeg', caption: 'Eu a parecer um pai a tirar fotos tuas em todo o lado.' },
            { src: 'ImagesTerreio/TerreioSentada.jpeg', caption: 'É isso.. Mais uma hahhaha.' },
            { src: 'ImagesTerreio/ComRonaldo.jpeg', caption: 'Já viste que até com o Ronaldo tiraste uma foto.' },
            { src: 'ImagesTerreio/BifeMaravilhoso.jpeg', caption: 'E este bife maravilhoso? AHHHHHHHHHH.' },
            { src: 'ImagesTerreio/Cocktails.jpeg', caption: 'Bem fofis a beber uns cocktails.' },
            { src: 'ImagesTerreio/FotoCasalBife.jpeg', caption: 'Só porque somos lindos.' },
            { src: 'ImagesTerreio/PequenoAlmoçoLisboa.jpeg', caption: 'Até pequeno almoço já tomamos em lisboa, bem bom que estava.' },
            { src: 'ImagesTerreio/RossioNatal.jpeg', caption: 'No nosso primeiro mercado de Natal, bem lindos.' },
            { src: 'ImagesTerreio/LuzesNatal.jpeg', caption: 'A nossa foto nas luzes de Natal de Lisboa.' },
            { src: 'ImagesTerreio/LuzesNatalFilipe.jpeg', caption: 'Claro que não podia faltar a foto com o Pipozinho née.' },
            { src: 'ImagesTerreio/LuzesNatalAfonso.jpeg', caption: 'E com esta pulgaaaaaa.' },
        ]
    }
];

// Create a modal for memory details and gallery
function createModal() {
    let modal = document.getElementById('memory-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'memory-modal';
        modal.className = 'memory-modal';
        modal.innerHTML = `
      <div class="modal-content">
        <button class="modal-close" id="modal-close">&times;</button>
        <h2 id="modal-title"></h2>
        <p id="modal-description"></p>
        <div id="modal-gallery" class="modal-gallery"></div>
      </div>
    `;
        document.body.appendChild(modal);
        document.getElementById('modal-close').onclick = () => {
            modal.style.display = 'none';
            document.getElementById('envelope-btn').classList.remove('hidden');
        };
        modal.onclick = e => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.getElementById('envelope-btn').classList.remove('hidden');
            }
        };
    }
    return modal;
}

// Update modal to show one image at a time with caption and navigation
function showMemoryModal(memory) {
    const modal = createModal();
    document.getElementById('envelope-btn').classList.add('hidden');
    addRomanticHeartsToModal(modal);
    document.getElementById('modal-title').textContent = memory.name;
    document.getElementById('modal-description').textContent = memory.description;
    const gallery = document.getElementById('modal-gallery');
    gallery.innerHTML = '';

    let current = 0;
    function renderImage(idx, direction = 0) {
        // direction: -1 (prev), 1 (next), 0 (first)
        // Fade out current
        if (gallery.firstChild) {
            const oldImg = gallery.querySelector('.gallery-img');
            const oldCaption = gallery.querySelector('.gallery-caption');
            const oldNav = gallery.querySelector('.gallery-nav');
            if (oldImg) oldImg.classList.add('fade-out');
            if (oldCaption) oldCaption.classList.add('fade-out');
            if (oldNav) oldNav.classList.add('fade-out');
            setTimeout(() => {
                gallery.innerHTML = '';
                showNew();
            }, 420); // tempo mais lento
        } else {
            showNew();
        }
        function showNew() {
            const imgObj = memory.images[idx];
            const imgEl = document.createElement('img');
            imgEl.src = imgObj.src;
            imgEl.alt = memory.name + ' photo ' + (idx + 1);
            imgEl.className = 'gallery-img fade-in';
            // Clique para expandir/recolher
            imgEl.onclick = function () {
                if (!imgEl.classList.contains('expanded')) {
                    imgEl.classList.add('expanded');
                    document.body.style.overflow = 'hidden';
                    // Adiciona botão de fechar
                    let closeBtn = document.createElement('button');
                    closeBtn.innerHTML = '&times;';
                    closeBtn.className = 'img-close-btn';
                    closeBtn.onclick = function (e) {
                        e.stopPropagation();
                        imgEl.classList.remove('expanded');
                        document.body.style.overflow = '';
                        closeBtn.remove();
                    };
                    imgEl.parentNode.appendChild(closeBtn);
                }
            };
            gallery.appendChild(imgEl);
            // Caption
            const caption = document.createElement('div');
            caption.className = 'gallery-caption fade-in';
            caption.textContent = imgObj.caption;
            gallery.appendChild(caption);
            // Navigation
            const nav = document.createElement('div');
            nav.className = 'gallery-nav fade-in';
            if (idx > 0) {
                const prev = document.createElement('button');
                prev.innerHTML = '⟵';
                prev.className = 'gallery-btn';
                prev.onclick = () => { renderImage(--current, -1); };
                nav.appendChild(prev);
            }
            if (idx < memory.images.length - 1) {
                const next = document.createElement('button');
                next.innerHTML = '⟶';
                next.className = 'gallery-btn';
                next.onclick = () => { renderImage(++current, 1); };
                nav.appendChild(next);
            }
            gallery.appendChild(nav);
            setTimeout(() => {
                imgEl.classList.remove('fade-in');
                caption.classList.remove('fade-in');
                nav.classList.remove('fade-in');
            }, 600); // tempo mais lento
        }
    }
    renderImage(current);
    modal.style.display = 'flex';
}

// Função para adicionar corações animados ao fundo do modal
function addRomanticHeartsToModal(modal) {
    // Remover corações antigos
    modal.querySelectorAll('.romantic-heart').forEach(e => e.remove());
    // Adicionar vários corações em posições aleatórias
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.className = 'romantic-heart';
        heart.innerHTML = '❤';
        heart.style.left = (10 + Math.random() * 80) + '%';
        heart.style.bottom = (-30 + Math.random() * 30) + 'px';
        heart.style.fontSize = (1.5 + Math.random() * 1.5) + 'rem';
        heart.style.animationDelay = (Math.random() * 6) + 's';
        modal.appendChild(heart);
    }
}

// Função para criar corações animados
function spawnHearts(x, y, count = 8) {
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.className = 'flying-heart';
        heart.innerHTML = '❤';
        document.body.appendChild(heart);
        // Posição inicial
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        // Randomizar direção e tamanho
        const angle = Math.random() * Math.PI * 2;
        const distance = 60 + Math.random() * 60;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        const scale = 0.7 + Math.random() * 0.7;
        heart.style.transform = `scale(${scale})`;
        setTimeout(() => {
            heart.style.transform = `translate(${dx}px, ${dy}px) scale(${scale}) rotate(${Math.random() * 60 - 30}deg)`;
            heart.style.opacity = '0';
        }, 10);
        setTimeout(() => heart.remove(), 2200); // mais lento
    }
}

// Adicionar corações ao clicar nas imagens e setas
function addHeartEffectToGallery() {
    document.body.addEventListener('click', function (e) {
        if (e.target.classList.contains('gallery-img') || e.target.classList.contains('gallery-btn')) {
            const rect = e.target.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            spawnHearts(x, y);
        }
    });
}
addHeartEffectToGallery();

// Add heart pins to the map with click event for modal
locations.forEach(loc => {
    L.marker([loc.lat, loc.lng], { icon: heartIcon })
        .addTo(map)
        .on('click', () => showMemoryModal(loc))
        .bindTooltip(loc.name, { permanent: false, direction: 'top' });
});
