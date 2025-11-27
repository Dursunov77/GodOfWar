// Init Icons
lucide.createIcons();

/* --- 1. DATA (Reduced to 3 items per category) --- */
const gameData = {
    sparta: {
        title: "GHOST OF SPARTA",
        desc: "Боги Олимпа покинули меня. Теперь надежды нет.",
        realmName: "Олимп",
        realmDesc: "Царство Богов, возвышающееся над Грецией. Здесь, среди мраморных колонн и золотых залов, вершились судьбы.",
        bg: "https://i.ytimg.com/vi/zaoPDB97QxA/maxresdefault.jpg",
        particleColor: "255, 69, 0", 
        mobs: [
            { name: "Гидра", img: "https://i.ytimg.com/vi/qfe_z4lxXvE/maxresdefault.jpg", type: "Чудовище", lore: "Король морей, бич моряков Эгейского моря. Ее головы регенерируют, если их не прижечь." },
            { name: "Минотавр", img: "https://steemitimages.com/DQmZBb867mKHyNoEASBTXLVb9wc9QXwWojBbfM8nUFUT7ZS/boss.jpg", type: "Зверь", lore: "Гигантский получеловек-полубык, закованный в броню Пандоры. Охраняет лабиринт веками." },
            { name: "Медуза", img: "https://i.ytimg.com/vi/o0U3zPYQKjw/maxresdefault.jpg", type: "Горгона", lore: "Королева горгон. Один ее взгляд обращает плоть в камень." }
        ],
        allies: [
            { name: "Афина", img: "https://i.ytimg.com/vi/E0z51Sh4m2c/maxresdefault.jpg", type: "Богиня", lore: "Богиня мудрости. Всегда направляла Кратоса." },
            { name: "Пандора", img: "https://i.ytimg.com/vi/0TQNhIZKlpE/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEwgUChlMA8=&rs=AOn4CLCkZvu_0DGHm2rxCTkrEuQpBy8EKw", type: "Ключ", lore: "Ключ к Ящику Пандоры. Единственная, кто пробудила в Кратосе надежду." },
            { name: "Деймос", img: "https://prod.assets.earlygamecdn.com/images/God-Of-War-Deimos.png", type: "Брат", lore: "Младший брат Кратоса, похищенный богами в детстве." }
        ],
        gear: [
            { name: "Клинки Хаоса", icon: "flame", lore: "Клинки, выкованные в недрах Аида. Прикованы к плоти владельца как знак рабства." },
            { name: "Меч Артемиды", icon: "sword", lore: "Гигантский клинок, дарованный богиней охоты. Рассекает броню как масло." },
            { name: "Золотое Руно", icon: "shield", lore: "Легендарный артефакт, способный отражать любую магическую атаку." }
        ]
    },
    north: {
        title: "MIDGARD'S FATE",
        desc: "В этом мире свои последствия за убийство богов.",
        realmName: "Мидгард",
        realmDesc: "Земля людей, скованная Фимбулвинтером. Снежные пики, замерзшие озера и леса, полные опасностей.",
        bg: "https://cdna.artstation.com/p/assets/images/images/011/397/568/large/ryan-baker-midgard-01.jpg?1529391260",
        particleColor: "200, 230, 255",
        mobs: [
            { name: "Драугр", img: "https://i.ytimg.com/vi/QQLZcQByiC8/maxresdefault.jpg", type: "Нежить", lore: "Восставшие мертвецы, чьи души слишком яростны, чтобы покинуть этот мир." },
            { name: "Тролль", img: "https://i.ytimg.com/vi/ScYNH9u3dLo/maxresdefault.jpg", type: "Гигант", lore: "Огромные существа, носящие с собой тотемы. Владеют силой стихий." },
            { name: "Бальдр", img: "https://i.ytimg.com/vi/16AQYOVULeI/maxresdefault.jpg", type: "Ас", lore: "Сын Одина. Проклят бессмертием: он не чувствует ни боли, ни удовольствия." }
        ],
        allies: [
            { name: "Атрей", img: "https://www.savebutonu.com/wp-content/uploads/2022/04/god_of_war_ragnarok-1.jpg", type: "Локи", lore: "Сын Кратоса. Наполовину бог, наполовину великан." },
            { name: "Мимир", img: "https://i.ytimg.com/vi/mKRdHMDHzBM/maxresdefault.jpg", type: "Голова", lore: "Мудрейший из живущих. Один заточил его в дереве." },
            { name: "Брок", img: "https://i.ytimg.com/vi/fP3f1Z9DR3A/maxresdefault.jpg", type: "Кузнец", lore: "Грубый гном-кузнец. Вместе с братом создал Мьёльнир и Левиафан." }
        ],
        gear: [
            { name: "Левиафан", icon: "axe", lore: "Топор, созданный для Фей. Напитан магией льда." },
            { name: "Щит Стража", icon: "shield-check", lore: "Складной щит, подарок Фей. Идеален для парирования." },
            { name: "Лук Когтя", icon: "crosshair", lore: "Лук Атрея. Усилен магией рун и призывает духов." }
        ]
    },
    valhalla: {
        title: "ASGARD'S FALL",
        desc: "Вальхалла не примет нас. Мы сами творим свою судьбу.",
        realmName: "Вальхалла",
        realmDesc: "Зал павших в Асгарде. Место вечных пиров и бесконечных битв.",
        bg: "https://avatars.mds.yandex.net/i?id=c5ffdd0c743c0e24d7c0b4d555b67ff4_l-13079322-images-thumbs&n=13",
        particleColor: "255, 215, 0", 
        mobs: [
            { name: "Тор", img: "https://i.ytimg.com/vi/4rKYupAX7eA/maxresdefault.jpg", type: "Громовержец", lore: "Сильнейший из асов. Его молот не знает промаха." },
            { name: "Один", img: "https://comicvine.gamespot.com/a/uploads/original/11173/111732480/8894994-god_of_war_odin.jpg", type: "Всеотец", lore: "Помешанный на знаниях. Пожертвовал глазом ради мудрости." },
            { name: "Валькирия", img: "https://i.ytimg.com/vi/p8QeCKZYfbQ/maxresdefault.jpg", type: "Воительница", lore: "Элитные воительницы Одина. Забирают души павших." }
        ],
        allies: [
            { name: "Тюр", img: "https://i.ytimg.com/vi/nBZazmqb4rc/maxresdefault.jpg", type: "Бог Войны", lore: "Скандинавский Бог Войны, искавший мира." },
            { name: "Ангрбода", img: "https://i.ytimg.com/vi/M0uh1H7PEag/maxresdefault.jpg", type: "Йотун", lore: "Одна из последних великанов. Хранительница пророчеств." },
            { name: "Фенрир", img: "https://i.ytimg.com/vi/Qi0wUFpePhw/maxresdefault.jpg", type: "Волк", lore: "Гигантский волк, способный разрывать ткань пространства." }
        ],
        gear: [
            { name: "Копье Драупнир", icon: "pen-tool", lore: "Копье, которое размножается при ударе." },
            { name: "Меч Ингрида", icon: "sword", lore: "Живой меч, сражающийся сам по себе." },
            { name: "Гьяллархорн", icon: "trumpet", lore: "Рог, возвещающий о начале Рагнарека." }
        ]
    },
    abyss: {
        title: "HELHEIM'S DEPTHS",
        desc: "Никогда не забывай, кто ты есть.",
        realmName: "Хельхейм",
        realmDesc: "Царство мертвых, где царит вечный холод. Здесь нет огня.",
        bg: "https://i.ytimg.com/vi/Xnyw1kXUlvk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEggZShQMA8=&amp;rs=AOn4CLC2dwMkxMNETgAlNTS5_o4-NYESJg",
        particleColor: "50, 205, 50", 
        mobs: [
            { name: "Хранитель Моста", img: "https://i.ytimg.com/vi/tvM9zsLSlnM/maxresdefault.jpg", type: "Страж", lore: "Охраняет мост в Хельхейм. Нужно вырвать его сердце." },
            { name: "Гарм", img: "https://i.ytimg.com/vi/r3mVbNhh2Tc/maxresdefault.jpg", type: "Пес", lore: "Бессмертный волк, пожирающий саму реальность." },
            { name: "Легионер", img: "https://i.ytimg.com/vi/qyXMALHHHWc/maxresdefault.jpg", type: "Дух", lore: "Павшие воины, чьи души замерзли навечно." }
        ],
        allies: [
            { name: "Хрёсвельг", img: "https://gamemag.ru/images/cache/News/News128721/ca960b08b8-2_1390x600.jpg", type: "Птица", lore: "Гигантская птица, сидящая на краю Хельхейма." },
            { name: "Блуждающий дух", img: "https://avatars.mds.yandex.net/i?id=e857c38ab2ef69cc52681dfb0e8ccc82_l-5485004-images-thumbs&n=13", type: "НПС", lore: "Душа, ищущая покоя." },
            { name: "Маска", img: "https://avatars.mds.yandex.net/i?id=6509601839d5cea4add1185c1e9b30d3_l-5309177-images-thumbs&n=13", type: "Тайна", lore: "Артефакт, дающий знания о разломе мироздания." }
        ],
        gear: [
            { name: "Ветра Хель", icon: "wind", lore: "Энергия, которую можно переносить между сферами." },
            { name: "Камень Душ", icon: "gem", lore: "Позволяет временно вырывать души врагов." },
            { name: "Сердце Тролля", icon: "heart-pulse", lore: "Дарует невероятную регенерацию." }
        ]
    }
};

const runeMap = {
    'a': 'ᚨ', 'b': 'ᛒ', 'c': 'ᚲ', 'd': 'ᛞ', 'e': 'ᛖ', 'f': 'ᚠ', 'g': 'ᚷ',
    'h': 'ᚺ', 'i': 'ᛁ', 'j': 'ᛃ', 'k': 'ᚲ', 'l': 'ᛚ', 'm': 'ᛗ', 'n': 'ᚾ',
    'o': 'ᛟ', 'p': 'ᛈ', 'q': 'ᚲ', 'r': 'ᚱ', 's': 'ᛊ', 't': 'ᛏ', 'u': 'ᚢ',
    'v': 'ᚹ', 'w': 'ᚹ', 'x': 'ᛉ', 'y': 'ᛃ', 'z': 'ᛉ',
    'а': 'ᚨ', 'б': 'ᛒ', 'в': 'ᚹ', 'г': 'ᚷ', 'д': 'ᛞ', 'е': 'ᛖ', 'ж': 'ᛃ', 'з': 'ᛉ',
    'и': 'ᛁ', 'й': 'ᛃ', 'к': 'ᚲ', 'л': 'ᛚ', 'м': 'ᛗ', 'н': 'ᚾ', 'о': 'ᛟ', 'п': 'ᛈ',
    'р': 'ᚱ', 'с': 'ᛊ', 'т': 'ᛏ', 'у': 'ᚢ', 'ф': 'ᚠ', 'х': 'ᚺ', 'ц': 'ᛉ', 'ч': 'ᚲ',
    'ш': 'ᛊ', 'щ': 'ᛊ', 'ъ': '', 'ы': 'ᛁ', 'ь': '', 'э': 'ᛖ', 'ю': 'ᚢ', 'я': 'ᚨ',
    ' ': ' '
};

const runesData = [
    { char: "ᚠ", name: "Fehu", mean: "Богатство, начало" },
    { char: "ᚢ", name: "Uruz", mean: "Сила, выносливость" },
    { char: "ᚦ", name: "Thurisaz", mean: "Защита, разрушение" },
    { char: "ᚨ", name: "Ansuz", mean: "Мудрость, знание" },
    { char: "ᚱ", name: "Raido", mean: "Путешествие, путь" },
    { char: "ᚲ", name: "Kenaz", mean: "Огонь, творчество" },
    { char: "ᚷ", name: "Gebo", mean: "Дар, партнерство" },
    { char: "ᚹ", name: "Wunjo", mean: "Радость, гармония" },
    { char: "ᚺ", name: "Hagalaz", mean: "Разрушение, очищение" },
    { char: "ᚾ", name: "Nauthiz", mean: "Нужда, испытание" }
];

/* --- 2. PARTICLE SYSTEM --- */
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particle-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.color = "200, 230, 255"; 
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.animate();
    }
    resize() { this.canvas.width = window.innerWidth; this.canvas.height = window.innerHeight; }
    setColor(rgbString) { this.color = rgbString; }
    createParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 3 + 1,
            speedY: Math.random() * 1 - 0.5,
            speedX: Math.random() * 1 - 0.5,
            opacity: Math.random()
        };
    }
    update() {
        if (this.particles.length < 80) this.particles.push(this.createParticle());
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.particles.forEach((p, index) => {
            p.y += p.speedY; p.x += p.speedX;
            if (p.y < 0 || p.y > this.canvas.height || p.x < 0 || p.x > this.canvas.width) this.particles[index] = this.createParticle();
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(${this.color}, ${p.opacity})`;
            this.ctx.fill();
        });
    }
    animate() { this.update(); requestAnimationFrame(() => this.animate()); }
}

/* --- 3. MAIN APP LOGIC --- */
class App {
    constructor() {
        this.currentMood = 'north';
        this.particles = new ParticleSystem();
        this.init();
    }

    init() {
        // Custom Cursor
        document.addEventListener('mousemove', (e) => {
            const cursor = document.getElementById('custom-cursor');
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Parallax Logic (Optimized with requestAnimationFrame)
        let ticking = false;
        const bg = document.getElementById('heroBg');
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrolled = window.scrollY; // Preferred over pageYOffset
                    // Use translate3d for hardware acceleration
                    if(bg) bg.style.transform = `translate3d(0, ${scrolled * 0.4}px, 0)`;
                    ticking = false;
                });
                ticking = true;
            }
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) entry.target.classList.add('active');
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        this.setupEventListeners();

        window.addEventListener('load', () => {
            const preloader = document.getElementById('preloader');
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => preloader.remove(), 800);
            }, 1500); 
        });

        this.setMood('north');
        this.startClock();
        this.renderRunes();
    }

    setupEventListeners() {
        document.querySelectorAll('[data-mood]').forEach(btn => {
            btn.addEventListener('click', () => this.setMood(btn.dataset.mood));
        });
        document.querySelectorAll('[data-time]').forEach(btn => {
            btn.addEventListener('click', () => this.setTimeOfDay(btn.dataset.time));
        });
        document.getElementById('autoTimeBtn').addEventListener('click', () => this.toggleAutoTime());
        document.getElementById('soundBtn').addEventListener('click', () => this.toggleSound());
        document.getElementById('closeModalBtn').addEventListener('click', () => this.closeModal());
        
        const burgerBtn = document.getElementById('burgerBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                burgerBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });

        document.getElementById('nameInput').addEventListener('input', (e) => this.translate(e.target.value));
        document.getElementById('clockWidget').addEventListener('click', () => this.toggleAutoTime());
    }

    setMood(mood) {
        this.currentMood = mood;
        const data = gameData[mood];
        
        document.body.className = document.body.className.replace(/mood-\w+/, `mood-${mood}`);
        this.particles.setColor(data.particleColor);

        const heroTitle = document.getElementById('heroTitle');
        heroTitle.style.opacity = 0;

        document.querySelectorAll('[data-mood]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mood === mood);
        });

        setTimeout(() => {
            heroTitle.innerText = data.title;
            document.getElementById('heroDesc').innerText = data.desc;
            document.getElementById('heroBg').style.backgroundImage = `url('${data.bg}')`;
            
            document.getElementById('realmTitle').innerText = data.realmName;
            document.getElementById('realmDesc').innerText = data.realmDesc;
            document.getElementById('realmImg').style.backgroundImage = `url('${data.bg}')`;

            this.renderGrid('bestiaryGrid', data.mobs, 'mobs');
            this.renderGrid('alliesGrid', data.allies, 'allies');
            this.renderGrid('arsenalGrid', data.gear, 'gear'); 

            heroTitle.style.opacity = 1;
            lucide.createIcons();
            this.reattachHover();
        }, 300);
    }

    // MODAL SYSTEM
    openModal(category, index) {
        const data = gameData[this.currentMood][category][index];
        this.showModalContent(data.name, data.lore || data.desc || "История утеряна...", data.img || (category === 'gear' ? 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?q=80&w=2064' : ''));
    }
    
    showModalContent(title, text, imgUrl) {
        document.getElementById('modalTitle').innerText = title;
        document.getElementById('modalDesc').innerText = text;
        document.getElementById('modalImg').style.backgroundImage = `url('${imgUrl}')`;
        document.getElementById('loreModal').classList.add('active');
    }

    closeModal() {
        document.getElementById('loreModal').classList.remove('active');
    }

    renderGrid(elementId, items, category) {
        const container = document.getElementById(elementId);
        container.innerHTML = items.map((item, index) => {
            const isGear = category === 'gear';
            const style = `animation-delay: ${index * 0.1}s`; // Staggered animation
            const clickAction = `onclick="app.openModal('${category}', ${index})"`;
            
            if (isGear) {
                return `
                    <div class="card mouse-hover card-gear card-appear" style="${style}" ${clickAction}>
                        <i data-lucide="${item.icon}"></i>
                        <h3>${item.name}</h3>
                    </div>
                `;
            } else {
                return `
                    <div class="card mouse-hover card-appear" style="${style}" ${clickAction}>
                        <div class="card-img" style="background-image: url('${item.img}')"></div>
                        <div class="card-content">
                            <h3>${item.name}</h3>
                            <p>${item.type}</p>
                        </div>
                    </div>
                `;
            }
        }).join('');
    }
    
    renderRunes() {
        const container = document.getElementById('runeGrid');
        // Render 8 runes
        container.innerHTML = runesData.slice(0, 8).map((rune, index) => `
            <div class="rune-stone mouse-hover card-appear" style="animation-delay: ${index * 0.05}s">
                ${rune.char}
                <div class="rune-info-hover">
                    <div class="rune-name">${rune.name}</div>
                    <div class="rune-mean">${rune.mean}</div>
                </div>
            </div>
        `).join('');
    }

    translate(text) {
        const output = text.toLowerCase().split('').map(char => runeMap[char] || char).join('');
        document.getElementById('runeOutput').innerText = output;
    }

    // TOGGLE SOUND (PLAYS MUSIC)
    toggleSound() {
        const audio = document.getElementById('bgMusic');
        this.soundEnabled = !this.soundEnabled;
        const btn = document.getElementById('soundBtn');
        
        if (this.soundEnabled) {
            // Attempt to play
            audio.play().catch(error => {
                console.log("Autoplay prevented:", error);
                this.soundEnabled = false;
            });
            btn.innerHTML = '<i data-lucide="volume-2"></i>';
        } else {
            audio.pause();
            btn.innerHTML = '<i data-lucide="volume-x"></i>';
        }
        lucide.createIcons();
    }

    setTimeOfDay(phase) {
        document.getElementById('autoTimeBtn').classList.remove('active');
        let hour = 13;
        if(phase === 'evening') hour = 18;
        if(phase === 'night') hour = 23;
        
        document.querySelectorAll('[data-time]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.time === phase);
        });

        this.updateEnvironment(hour, 0);
    }
    
    toggleAutoTime() {
        document.getElementById('autoTimeBtn').classList.add('active');
        document.querySelectorAll('[data-time]').forEach(btn => btn.classList.remove('active'));
        const now = new Date();
        this.updateEnvironment(now.getHours(), now.getMinutes());
    }

    startClock() {
        setInterval(() => {
            if (document.getElementById('autoTimeBtn').classList.contains('active')) {
                const now = new Date();
                this.updateEnvironment(now.getHours(), now.getMinutes());
            }
        }, 1000);
    }

    updateEnvironment(hours, minutes = 0) {
        const overlay = document.getElementById('timeOverlay');
        const timeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        document.getElementById('gameClock').innerText = timeStr;

        let period = "День";
        if (hours >= 6 && hours < 17) {
            overlay.style.background = "rgba(255,255,255,0)";
            overlay.style.mixBlendMode = "normal";
            period = "День";
        } else if (hours >= 17 && hours < 21) {
            overlay.style.background = "linear-gradient(to bottom, rgba(255, 69, 0, 0.4), rgba(75, 0, 130, 0.3))"; 
            overlay.style.mixBlendMode = "multiply";
            period = "Вечер";
        } else {
            overlay.style.background = "rgba(2, 6, 23, 0.9)";
            overlay.style.mixBlendMode = "multiply";
            period = "Ночь";
        }
        
        document.getElementById('timePeriod').innerText = period;
    }

    reattachHover() {
        document.querySelectorAll('.mouse-hover').forEach(el => {
            el.onmouseenter = () => document.getElementById('custom-cursor').classList.add('hovered');
            el.onmouseleave = () => document.getElementById('custom-cursor').classList.remove('hovered');
        });
    }
}

const app = new App();