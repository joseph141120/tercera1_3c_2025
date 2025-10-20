console.log("Cards Cargado");
const dataCards = [
    {
        "tittle": "Componentes",
        "url_imagen": "./img/componentes_imagen.jpg",
        "desc": "Encontraras una amplia variedad de Componentes para tu computadora!!",
        "cta": "Mostrar mas...",
        "link": "./componentes.php",

    },
     {
        "tittle": "Promociones del mes",
        "url_imagen": "./img/promocion_del_mes.png",
        "desc": "Ofertas unicas!! que NO conseguiras en Otro lado",
        "cta": "Mostrar mas...",
        "link": "./ofertas.php",

    },
      {
        "tittle": "Perifericos",
        "url_imagen": "./img/perifericos_imagen.png",
        "desc": "Aqui encontraras una amplia variedad de Perifericos para tu computadora o consola",
        "cta": "Mostrar mas...",
        "link": "./perifericos.php",

    }
    
];

(function () {
    let CARD = {

        init: function() {
            let _self = this;
            this.insertData(_self);
        },

        insertData:function(_self) {
            dataCards.map(function (item, index) {
                document.querySelector('.card-list').insertAdjacentHTML('beforeend',_self.tplCardItem(item, index));
            })
        },

        tplCardItem: function (item, index) {
            return(
                `<div class='card-item id='card-number-${index}'>
                <img src='${item.url_imagen}'>
                <div class='card-info'>
                    <p class='card-tittle'>${item.tittle}</p>
                    <p class='card-desc'>${item.desc}</p>
                    <a class='card-cta' target='blank' href='${item.link}'>${item.cta}</a>
                </div>
            </div>`)
        },
    }
    CARD.init();
})();
