console.log("Cards Cargado");
const dataCards = [
    {
        "tittle": "Promocion del año",
        "url_imagen": "",
        "desc": "La mejor promocion del año!!",
        "cta": "Mostrar mas...",
        "link": "",

    },
     {
        "tittle": "Promociones del mes",
        "url_imagen": "",
        "desc": "Ofertas unicas!!",
        "cta": "Mostrar mas...",
        "link": "",

    },
      {
        "tittle": "Outlet",
        "url_imagen": "",
        "desc": "Perfectas condiciones!!",
        "cta": "Mostrar mas...",
        "link": "",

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
                `<div class='card-item id='card-number-${index}'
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
