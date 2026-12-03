<script setup>
import BotonWpp from '~/components/layouts/BotonWpp.vue';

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
            
        </footer>
    </div>
</template>