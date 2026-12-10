<script setup>
import BotonWpp from '~/components/layouts/BotonWpp.vue';
import Footer from '~/components/layouts/footer/Footer.vue';
import Navbar from '~/components/layouts/navbar/Navbar.vue';


</script>

<template>
    <div>
        <header>
            <Navbar />
            <boton-wpp />
        </header>
        <main>
            <slot />
        </main>
        <footer>
            <Footer />
        </footer>
    </div>
</template>