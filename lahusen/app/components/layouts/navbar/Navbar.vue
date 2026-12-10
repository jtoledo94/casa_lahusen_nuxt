<script setup>

</script>



<template>
    <nav class="navbar navbar-expand-lg navbar-container">
        <div class="container-fluid">

            <!-- Logo -->
            <NuxtLink to="/" class="navbar-brand navbar-logo">
                <!-- <img src="/imgs/logos/logo.png" alt="Casa Lahusen"> -->
            </NuxtLink>

            <!-- Marca central en desktop -->
            <NuxtLink to="/" class="navbar-title d-none d-lg-block">
                CASA LAHUSEN
            </NuxtLink>

            <!-- Botón hamburguesa -->
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent"
                aria-controls="navbarContent" aria-expanded="false" aria-label="Abrir menú">
                <span class="navbar-toggler-icon"></span>
            </button>

            <!-- Contenido del navbar -->
            <div class="collapse navbar-collapse" id="navbarContent">

                <!-- Navegación -->
                <ul class="navbar-nav mx-auto">
                    <li class="nav-item">
                        <NuxtLink to="/filosofia" class="nav-link">
                            FILOSOFÍA
                        </NuxtLink>
                    </li>

                    <li class="nav-item">
                        <NuxtLink to="/alojamiento" class="nav-link">
                            ALOJAMIENTO
                        </NuxtLink>
                    </li>

                    <li class="nav-item">
                        <NuxtLink to="/experiencias" class="nav-link">
                            EXPERIENCIAS
                        </NuxtLink>
                    </li>

                    <li class="nav-item">
                        <NuxtLink to="/especialidades" class="nav-link">
                            ESPECIALIDADES
                        </NuxtLink>
                    </li>

                    <li class="nav-item">
                        <NuxtLink to="/rooftop" class="nav-link">
                            ROOFTOP
                        </NuxtLink>
                    </li>

                    <li class="nav-item">
                        <NuxtLink to="/contacto" class="nav-link">
                            CONTACTO
                        </NuxtLink>
                    </li>
                </ul>

                <!-- Acciones -->
                <div class="navbar-actions d-flex align-items-center gap-3">

                    <button class="language-selector">
                        🇪🇸 ES <span>⌄</span>
                    </button>

                    <NuxtLink to="/reservar" class="btn btn-outline-dark">
                        Reservar
                    </NuxtLink>

                </div>

            </div>
        </div>
    </nav>
</template>

<style scoped>
.navbar-container {
    background-color: #fff;
    padding: 15px 4%;
}

.navbar-logo img {
    width: 85px;
}

.navbar-title {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 20px;
    color: #34483e;
    text-decoration: none;
    font-size: 30px;
    letter-spacing: 5px;
}

.navbar-collapse {
    flex-basis: 100%;
}

.navbar-nav {
    margin-top: 65px;
}

.navbar-nav .nav-link {
    font-size: 12px;
    color: #333;
    padding: 10px 20px;
}

.navbar-actions {
    white-space: nowrap;
}

.language-selector {
    border: none;
    background: transparent;
    font-size: 13px;
}

@media (min-width: 992px) {
    .navbar-container .container-fluid {
        position: relative;
    }

    .navbar-collapse {
        justify-content: center;
    }
}

@media (max-width: 991.98px) {
    .navbar-title {
        display: none;
    }

    .navbar-nav {
        margin-top: 15px;
    }

    .navbar-actions {
        padding: 15px 0;
    }
}
</style>
