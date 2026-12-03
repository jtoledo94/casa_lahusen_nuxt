<script setup>
import BotonWpp from '~/components/layouts/BotonWpp.vue';
import Footer from '~/components/layouts/footer/Footer.vue';


</script>

<template>
    <div>
        <header>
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