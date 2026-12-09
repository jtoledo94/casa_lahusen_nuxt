<script setup></script>

<template>

    <div>
        <h2 class="text-center text-xl-start encabezados_footer playfair-display-regular">Seguinos</h2>
    </div>
    <div class="iconos d-flex justify-content-center justify-content-xl-start">
        <a target="_blank"
            href="https://www.facebook.com/people/Casa-Lahusen/61566383896384/?mibextid=LQQJ4d&rdid=TomcufDmF9YdtDBO&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F5E3jbiqJWRDEUngU%2F%3Fmibextid%3DLQQJ4d"><i
                class="fa-brands fa-facebook-f"></i></a>
        <a target="_blank" href="https://www.instagram.com/casalahusen/"><i class="fa-brands fa-instagram"></i></a>
        <a target="_blank" href="https://www.youtube.com/@bodegasdeluruguay949"><i class="fa-brands fa-youtube"></i></a>
        <a target="_blank" class="contenedor_logo_trip"
            href="https://www.tripadvisor.com.ar/Hotel_Review-g298066-d32682148-Reviews-Casa_Lahusen-Colonia_del_Sacramento_Colonia_Department.html"><img
                src="/imgs/iconos/tripAdvisor.png" alt="Logo de tripAdvisor"></a>
        <a target="_blank" class="contenedor_logo_trip" href="https://hotels.app.link/kdbMS5jToSb"><img
                src="/imgs/iconos/hotelescomblanco.png" alt="Logo de hoteles.com"></a>
    </div>

</template>

<style scoped>
.iconos a {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    color: transparent;
    display: flex;
    justify-content: center;
    align-items: center;
    text-decoration: none;
    border: 1px solid black;
    background-color: transparent;
    margin: 5px;
}

.iconos a:hover {
    background-color: #304b39;
}

.iconos i {
    font-size: 1.3rem;
    color: white;
}

.contenedor_logo_trip {
	width: 70px;
	height: 50px;
}

.contenedor_logo_trip img {
	width: 100%;
}
</style>