// ==================== SISTEMA DE SONIDOS GARANTIZADO ====================
let sonidosCargados = false;
const sonidos = {};

function cargarSonidos() {
    console.log("🔊 Cargando sonidos...");
    
    const urls = {
        click: 'https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3',
        cerveza: 'https://assets.mixkit.co/sfx/preview/mixkit-pouring-beer-343.mp3',
        llanto: 'https://assets.mixkit.co/sfx/preview/mixkit-crying-baby-887.mp3',
        pedo: 'https://assets.mixkit.co/sfx/preview/mixkit-cartoon-fart-bleep-1036.mp3',
        gallo: 'https://assets.mixkit.co/sfx/preview/mixkit-rooster-crowing-in-the-morning-2462.mp3',
        risa: 'https://assets.mixkit.co/sfx/preview/mixkit-evil-laugh-502.mp3',
        pizza: 'https://assets.mixkit.co/sfx/preview/mixkit-pizza-sizzling-in-the-oven-689.mp3'
    };
    
    // Cargar todos los sonidos
    Object.keys(urls).forEach(key => {
        sonidos[key] = new Audio(urls[key]);
        sonidos[key].preload = 'auto';
        sonidos[key].volume = 0.6;
    });
    
    sonidosCargados = true;
    console.log("✅ Sonidos cargados");
}

// Función SEGURA para reproducir sonidos
function playSound(nombre) {
    if (!sonidosCargados || !sonidos[nombre]) {
        console.log("⚠️ Sonido no disponible:", nombre);
        return;
    }
    
    // Crear un nuevo objeto Audio cada vez (más fiable)
    const audio = new Audio(sonidos[nombre].src);
    audio.volume = 0.6;
    
    // Reproducir y ignorar errores
    audio.play().catch(error => {
        console.log("🔇 No se pudo reproducir:", nombre, error);
    });
}

// Desbloquear audio al primer clic en la página
document.addEventListener('click', function desbloquearAudio() {
    if (!sonidosCargados) {
        // Reproducir un sonido silencioso para desbloquear
        const silencio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAZGF0YQQ=');
        silencio.volume = 0.001;
        silencio.play().then(() => {
            console.log("🎵 Audio desbloqueado");
        }).catch(e => console.log("Error desbloqueo:", e));
        
        sonidosCargados = true;
    }
}, { once: true });