<script setup>
const route = useRoute()
const isHome = computed(() => route.path === '/')
</script>

<template>
    <div>
        <a href="https://api.whatsapp.com/send/?phone=598093604480&text&type=phone_number&app_absent=0"
            :class="isHome ? 'contenedor_icono_whats_home' : 'contenedor_icono_whats'">
            <NuxtImg src="/imgs/iconos/whatsapp.png" alt="WhatsApp" />
        </a>
    </div>
</template>

<style scoped>
/* ESTILOS GENERALES */
.contenedor_icono_whats,
.contenedor_icono_whats_home {
    display: block;
    width: 50px;
    height: 50px;
    position: fixed;
    right: 2%;
    transition: transform 0.5s ease;
}

.contenedor_icono_whats img,
.contenedor_icono_whats_home img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
}

/* RESTO DE PÁGINAS */
.contenedor_icono_whats {
    bottom: 5%;
    z-index: 99999;
}

/* HOME */
.contenedor_icono_whats_home {
    bottom: 5%;
    z-index: 999999;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.4s ease, visibility 0.4s ease, transform 0.5s ease;
}

.contenedor_icono_whats:hover,
.contenedor_icono_whats_home:hover {
    transform: scale(1.2);
}

.contenedor_icono_whats_home.visible {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
}

@media (min-width: 1200px) {
    .contenedor_icono_whats_home {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
    }
}
</style>