// Google Analytics Loader (wird überall eingebunden)

(function(){

    const ga = document.createElement("script");

    ga.src = "https://www.googletagmanager.com/gtag/js?id=G-G2V97R671M";

    ga.async = true;

    document.head.appendChild(ga);

    window.dataLayer = window.dataLayer || [];

    function gtag(){ dataLayer.push(arguments); }

    gtag('js', new Date());

    gtag('config', 'G-G2V97R671M');

})();

