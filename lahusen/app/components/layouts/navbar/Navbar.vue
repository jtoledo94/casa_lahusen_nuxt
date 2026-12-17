<script setup>
import BotonCarrito from './BotonCarrito.vue';
import BotonReservar from './BotonReservar.vue';

const navbarHover = ref(false);
</script>

<template>
    <nav class="navbar navbar-expand-lg bg-body-tertiary"
    @mouseenter="navbarHover = true"
    @mouseleave="navbarHover = false">
        <div class="container-fluid">
             <NuxtLink to="/">
                <img v-if="navbarHover" src="/imgs/logos/logo_blanco_fuerte.png" alt="logo finca del sacramento" style="width: 100px;">
                <img v-else src="/imgs/logos/logo_verde_fuerte.png" alt="logo finca del sacramento" style="width: 100px;">
            </NuxtLink>
            <div class="d-block d-lg-none">
                <div class="d-flex gap-3">
                    <BotonCarrito />
                    <BotonReservar />
                </div>
            </div>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
                aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse justify-content-center p-2" id="navbarSupportedContent">
                <div>

                    <h1 class="text-center fs-2 titulo"><NuxtLink class="text-reset text-decoration-none" to="/">CASA LAHUSEN</NuxtLink> </h1>

                    <ul class="navbar-nav me-auto mb-2 mb-lg-0 d-flex">
                        <li class="nav-item">
                            <NuxtLink to="/" class="nav-link">Home</NuxtLink>
                        </li>
                        <li class="nav-item">
                            <NuxtLink to="/habitaciones" class="nav-link">Habitaciones</NuxtLink>
                        </li>
                        <li class="nav-item">
                            <NuxtLink to="/alojamientos" class="nav-link">Alojamientos</NuxtLink>
                        </li>
                        <li class="nav-item">
                            <NuxtLink to="/restaurante" class="nav-link">Restaurante</NuxtLink>
                        </li>
                        <li class="nav-item">
                            <NuxtLink to="/experiencias" class="nav-link">Experiencia</NuxtLink>
                        </li>
                        <li class="nav-item">
                            <NuxtLink to="/eventos" class="nav-link">Eventos</NuxtLink>
                        </li>
                        <li class="nav-item">
                            <NuxtLink to="/boutique" class="nav-link">Boutique</NuxtLink>
                        </li>
                        <li class="nav-item">
                            <NuxtLink to="/contacto" class="nav-link">Contacto</NuxtLink>
                        </li>
                    </ul>
                </div>
            </div>
            <div class=" d-none d-lg-block ">
                <div class="d-flex gap-3">
                    <!-- <BotonCarrito class="botones_nav" /> -->
                    <BotonReservar class="botones_nav" />
                </div>
            </div>
        </div>
    </nav>
</template>

<style scoped>
.nav-link.router-link-exact-active,
.nav-link.router-link-active {
    border-bottom: var(--verde) 2px solid;
}

/* Cambiar también el borde del link activo */
nav:hover .nav-link.router-link-exact-active,
nav:hover .nav-link.router-link-active {
    border-bottom-color: white;
}

.lineaBlanca {
    width: 50%;
    height: 1px;
    background: linear-gradient(to right, rgba(255, 255, 255, 0), white, rgba(255, 255, 255, 0));
    margin: 0 auto;

}

nav:hover {
    background-color: var(--bg-verde) !important;
    color: white;
}

nav:hover .navbar-nav .nav-link,
nav:hover .botones_nav{
    color: white !important;
}

nav:hover nav:hover .nav-link,
nav:hover h2 {
    color: white;
}

nav:hover .botones_nav {
    color: var(--verde);
}

.titulo {
    letter-spacing: 5px;
    font-family: 'Raleway', sans-serif !important;
	font-weight: 400;
}

</style>