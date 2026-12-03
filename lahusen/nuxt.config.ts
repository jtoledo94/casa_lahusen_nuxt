// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/image'
  ],
  css: [
    '@/assets/css/vendor.css'
  ],
  app: {
    baseURL: '/',
    head: {
      title: 'Casa Lahusen',
      htmlAttrs: {
        lang: 'es'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Descubre Casa Lahusen en Colonia del Sacramento, Uruguay. Relájate entre viñedos y disfruta de experiencias únicas.' },
        { name: 'robots', content: 'index, follow' },

        // Open Graph default
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Casa Lahusen' },
        { property: 'og:title', content: 'Casa Lahusen' },
        { property: 'og:description', content: 'Descubre Casa Lahusen en Colonia del Sacramento, Uruguay. Relájate entre viñedos y disfruta de experiencias únicas.' },
        { property: 'og:image', content: '/banner.webp' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        // Google Fonts preconnect
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },

        // Material Symbols
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200',
        },

        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },

        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Spectral:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,800;1,200;1,300;1,400;1,500;1,600;1,700;1,800&display=swap'
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Spectral:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,800;1,200;1,300;1,400;1,500;1,600;1,700;1,800&display=swap'
        },
        {
          rel: "stylesheet",
          href: "https://use.fontawesome.com/releases/v6.5.1/css/all.css"
        },
        {
          rel: "stylesheet",
          href: "https://use.fontawesome.com/releases/v6.5.1/css/v4-shims.css"
        }
      ],
      script: [

        /*  {
           src: 'https://www.googletagmanager.com/gtag/js?id=G-625YER2504',
           async: true
         }, */

        /*   {
            innerHTML: `
        window.dataLayer = window.dataLayer || [];
  
        function gtag() {
          dataLayer.push(arguments);
        }
  
        gtag('js', new Date());
        gtag('config', 'G-625YER2504');
      `
          },
          {
            textContent: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1665767886978568');
              fbq('track', 'PageView');
            `
          }, */

        /*   {
            src: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js',
            defer: true
          } */
      ],
    }
  }
})
