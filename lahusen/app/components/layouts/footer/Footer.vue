<script setup>
import InformacionFooter from './InformacionFooter.vue';
import InteresFooter from './InteresFooter.vue';
import LogoFooter from './LogoFooter.vue';
import RedesFooter from './RedesFooter.vue';

</script>

<template>
    <div class="footer">
        <div class="row container pt-5">
            <div class="col">
                <LogoFooter />
            </div>
            <div class="col">
                <InformacionFooter />
            </div>
            <div class="col">
                <InteresFooter />
            </div>
            <div class="col">
                <RedesFooter />
            </div>

        </div>
        <div class="mt-2">
            <p class="text-center mb-0 p-2">Copyright © Casa Lahusen 2024. All rights reserved.</p>
        </div>
    </div>

</template>


<style scoped>
.footer {
    background-color: #302e31;
    color: white;
}
</style>