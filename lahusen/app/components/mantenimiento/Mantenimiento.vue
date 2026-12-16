<script setup></script>

<template>
    <div class="">
        <div class="bg ">
            <div class="contenedor_informacion container">
                <div><img class="isologo mb-3 mt-5" src="/imgs/logos/logo_verde_fuerte.png" alt=""></div>
                <p class="fs-5" style="letter-spacing: 5px;">NOS ESTAMOS RENOVANDO</p>
                <h1 style="font-size: 54px; letter-spacing: 3px;">Volvemos muy pronto</h1>
                <p class="text-center mt-5 fs-5">Estamos realizando mejoras para seguir ofreciéndote una experiencia especial
                    en Casa Lahusen</p>
            </div>
        </div>
    </div>
</template>

<style>
.isologo {
    width: 100px;
}

.bg {
    background-image: url(/imgs/mantenimiento/imagen2.webp);
    background-position: center;
    background-size: cover;
    height: 964px;
    background-repeat: no-repeat;
    display: flex;
    justify-content: center;
    align-items: center;
}

.contenedor_informacion {
    background-color: #f1f0e7ea;
    height: 500px;
    width: 800px;
    display: flex;
    flex-direction: column;
    align-items: center;


}

.contenedor_informacion p,
.contenedor_informacion h2,
.contenedor_informacion h1 {
    color: var(--verde) !important;
}
</style>