const productos = [
  {
    nombre: "Apple IPhone 15",
    desc_corta:
      'Apple IPhone 15 Negro, 128 GB, 5G, 6.1" OLED Super Retina XDR, Chip A16 Bionic, iOS',
    desc_larga:
      'iPhone 15. El sistema de cámara dual más avanzado en un iPhone. Chip A16 Bionic ultrarrápido. Un gran salto en autonomía. Diseño resistente. Redes 5G de vértigo. Y una pantalla de 6.1" OLED Super Retina XDR más brillante. Y todo esto con una capacidad de 128 GB y en color negro. ¿Qué más se puede pedir?',
    precio: "689",
    opiniones: "4,6/5 705 opiniones",
    precio_descuento: "629",
    oferta: true,
    categoria: "Apple",
    imagen: "img/Apple1.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C"],

  },

  {
    nombre: "Apple IPhone 17 PRO",
    desc_corta:
      'Apple IPhone 17 PRO Naranja cósmico, 256 GB, 5G, 6.3 " OLED Super Retina XDR, Chip A19 Pro, iOS',
    desc_larga:
      "El iPhone 17 Pro y el iPhone 17 Pro Max llegan pisando fuerte con un rediseño total desde la propia base. Su nueva estructura Unibody de aluminio forjado térmicamente eleva la resistencia, el rendimiento y la autonomía a una nueva dimensión. Todo un hito de la ingeniería para crear los modelos de iPhone más potentes de la historia.",
    precio: "1319",
    opiniones: "4,3/5 452 opiniones",
    precio_descuento: "",
    oferta: false,
    categoria: "Apple",
    imagen: "img/Apple2.webp",
    colores: ["#FFFFFF", "#9C9C9C"],

  },

  {
    nombre: "Apple IPhone 16",
    desc_corta:
      'Apple IPhone 16 Negro, 128 GB, 5G, 6.1 " OLED Super Retina XDR, Chip A18 Bionic, iOS',
    desc_larga:
      "El nuevo iPhone 16 ha llegado para revolucionar la tecnología móvil. Con innovaciones de punta y un diseño elegante, este dispositivo está listo para mejorar tu vida en todos los aspectos.",
    precio: "819",
    opiniones: "4,5/5 612 opiniones",
    precio_descuento: "790",
    oferta: true,
    categoria: "Apple",
    imagen: "img/Apple3.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C", "#780765"],
 
  },
  {
    nombre: "Apple IPhone 14 Plus",
    desc_corta:
      'Apple IPhone 14 Plus Azul, 128 GB, 5G, 6.7" OLED Super Retina XDR, Chip A15 Bionic, iOS',
    desc_larga:
      "El iPhone 14 Plus ofrece una impresionante pantalla Super Retina XDR de 6.7 pulgadas, un rendimiento eficiente con el chip A15 Bionic y una batería que dura todo el día. Su sistema de cámaras avanzado captura fotos y videos con un nivel de detalle y color excepcionales.",
    precio: "759",
    opiniones: "4,4/5 489 opiniones",
    precio_descuento: "699",
    oferta: false,
    categoria: "Apple",
    imagen: "img/Apple4.webp",
    colores: ["#804000"],

  },
  {
    nombre: "Apple IPhone SE (3ª generación)",
    desc_corta:
      'Apple IPhone SE (3ª generación) Rojo, 64 GB, 5G, 4.7" Retina HD, Chip A15 Bionic, iOS',
    desc_larga:
      "El iPhone SE (3ª generación) combina el potente chip A15 Bionic del iPhone 13 con un diseño compacto y clásico. Con conectividad 5G, gran rendimiento y una cámara avanzada, es el equilibrio perfecto entre potencia y tamaño.",
    precio: "529",
    opiniones: "4,2/5 234 opiniones",
    precio_descuento: "",
    oferta: true,
    categoria: "Apple",
    imagen: "img/Apple5.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C", "#CD6954"],

  },
  {
    nombre: "Samsung Galaxy S24 Ultra",
    desc_corta:
      'Samsung Galaxy S24 Ultra Titanio gris, 256 GB, 5G, 6.8" AMOLED QHD+ Dynamic 2X, Snapdragon 8 Gen 3, Android',
    desc_larga:
      "El Galaxy S24 Ultra combina potencia y elegancia con su cuerpo de titanio y su pantalla AMOLED Dynamic 2X de 6.8 pulgadas. Equipado con el chip Snapdragon 8 Gen 3 y un sistema de cámaras de 200 MP, redefine la fotografía móvil y el rendimiento extremo. Incluye S Pen integrado y batería de larga duración.",
    precio: "1399",
    opiniones: "4,9/5 1023 opiniones",
    precio_descuento: "1299",
    oferta: true,
    categoria: "Samsung",
    imagen: "img/Samsung1.webp",
    colores: ["#FFFFFF", "#804000"],
 
  },
  {
    nombre: "Samsung Galaxy S23",
    desc_corta:
      'Samsung Galaxy S23 Negro fantasma, 128 GB, 5G, 6.1" AMOLED FHD+ Dynamic 2X, Snapdragon 8 Gen 2, Android',
    desc_larga:
      "El Samsung Galaxy S23 ofrece un diseño refinado, un rendimiento superior y una cámara de triple lente que captura cada detalle. Con su pantalla Dynamic AMOLED 2X y una experiencia fluida gracias al Snapdragon 8 Gen 2, es el compañero ideal para tu día a día.",
    precio: "899",
    opiniones: "4,3/5 578 opiniones",
    precio_descuento: "849",
    oferta: true,
    categoria: "Samsung",
    imagen: "img/Samsung2.webp",
    colores: ["#FFFFFF", "#804000", "#DF8905"],
 
  },
  {
    nombre: "Samsung Galaxy Z Fold5",
    desc_corta:
      'Samsung Galaxy Z Fold5 Azul hielo, 512 GB, 5G, 7.6" AMOLED Dynamic, Snapdragon 8 Gen 2, Android',
    desc_larga:
      "El Galaxy Z Fold5 lleva la productividad móvil a otro nivel con su gran pantalla plegable de 7.6 pulgadas y su diseño ultradelgado. Potenciado por el Snapdragon 8 Gen 2, ofrece rendimiento premium, multitarea avanzada y compatibilidad con S Pen.",
    precio: "1899",
    opiniones: "4,6/5 705 opiniones",
    precio_descuento: "",
    oferta: false,
    categoria: "Samsung",
    imagen: "img/Samsung3.webp",
    colores: ["#804000", "#9C9C9C"],
  
  },
  {
    nombre: "Samsung Galaxy A55",
    desc_corta:
      'Samsung Galaxy A55 Lavanda, 128 GB, 5G, 6.6" Super AMOLED FHD+, Exynos 1480, Android',
    desc_larga:
      "El Galaxy A55 destaca por su equilibrio entre potencia, estilo y precio. Su pantalla Super AMOLED FHD+ de 6.6 pulgadas ofrece una experiencia visual vibrante, mientras que el procesador Exynos 1480 garantiza un rendimiento ágil y eficiente.",
    precio: "449",
    opiniones: "4,8/5 312 opiniones",
    precio_descuento: "399",
    oferta: true,
    categoria: "Samsung",
    imagen: "img/Samsung4.webp",
    colores: ["#FFFFFF", "#000000", "#9C9C9C"],

  },
  {
    nombre: "Samsung Galaxy S24+",
    desc_corta:
      'Samsung Galaxy S24+ Negro ónix, 256 GB, 5G, 6.7" AMOLED QHD+ Dynamic 2X, Exynos 2400, Android',
    desc_larga:
      "El Galaxy S24+ combina una pantalla brillante, una batería de alto rendimiento y capacidades de inteligencia artificial para ofrecer una experiencia móvil inigualable. Su cámara con IA optimiza cada captura para resultados profesionales en cualquier entorno.",
    precio: "1199",
    opiniones: "4,5/5 612 opiniones",
    precio_descuento: "1099",
    oferta: false,
    categoria: "Samsung",
    imagen: "img/Samsung5.webp",
    colores: ["#FFFFFF"],

  },
  {
    nombre: "Xiaomi 14 Ultra",
    desc_corta:
      'Xiaomi 14 Ultra Blanco cerámico, 512 GB, 5G, 6.73" AMOLED QHD+, Snapdragon 8 Gen 3, Android',
    desc_larga:
      "El Xiaomi 14 Ultra redefine la fotografía móvil con su sistema de cámaras Leica y su impresionante pantalla AMOLED QHD+ de 6.73 pulgadas. Equipado con el potente Snapdragon 8 Gen 3, ofrece un rendimiento sobresaliente, una autonomía prolongada y carga ultrarrápida de 90W.",
    precio: "1299",
    opiniones: "4,4/5 489 opiniones",
    precio_descuento: "1199",
    oferta: true,
    categoria: "Xiaomi",
    imagen: "img/Xiaomi1.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C"],

  },
  {
    nombre: "Xiaomi 13T Pro",
    desc_corta:
      'Xiaomi 13T Pro Negro, 256 GB, 5G, 6.67" AMOLED CrystalRes 144Hz, MediaTek Dimensity 9200+, Android',
    desc_larga:
      "El Xiaomi 13T Pro combina rendimiento de gama alta y fotografía profesional Leica. Su pantalla AMOLED de 144Hz ofrece colores vivos y una fluidez excepcional, mientras que su potente chip MediaTek Dimensity 9200+ garantiza un rendimiento impecable para gaming y multitarea.",
    precio: "799",
    opiniones: "4,2/5 234 opiniones",
    precio_descuento: "",
    oferta: false,
    categoria: "Xiaomi",
    imagen: "img/Xiaomi2.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C"],

  },
  {
    nombre: "Redmi Note 13 Pro+",
    desc_corta:
      'Redmi Note 13 Pro+ Azul, 256 GB, 5G, 6.67" AMOLED FHD+ 120Hz, MediaTek Dimensity 7200 Ultra, Android',
    desc_larga:
      "El Redmi Note 13 Pro+ ofrece un equilibrio perfecto entre potencia, diseño y precio. Su cámara de 200 MP, pantalla AMOLED de 120Hz y batería de 5000 mAh con carga rápida de 120W lo convierten en una opción excelente para usuarios exigentes.",
    precio: "499",
    opiniones: "4,9/5 1023 opiniones",
    precio_descuento: "459",
    oferta: true,
    categoria: "Xiaomi",
    imagen: "img/Xiaomi3.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C"],

  },
  {
    nombre: "Xiaomi 13",
    desc_corta:
      'Xiaomi 13 Verde, 256 GB, 5G, 6.36" AMOLED FHD+ 120Hz, Snapdragon 8 Gen 2, Android',
    desc_larga:
      "El Xiaomi 13 combina potencia, estilo y calidad fotográfica gracias a su colaboración con Leica. Con el chip Snapdragon 8 Gen 2 y una pantalla AMOLED de 6.36 pulgadas, ofrece rendimiento y eficiencia de primer nivel.",
    precio: "999",
    opiniones: "4,3/5 578 opiniones",
    precio_descuento: "",
    oferta: false,
    categoria: "Xiaomi",
    imagen: "img/Xiaomi4.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C"],

  },
  {
    nombre: "Redmi Note 12 5G",
    desc_corta:
      'Redmi Note 12 5G Gris grafito, 128 GB, 5G, 6.67" AMOLED FHD+ 120Hz, Snapdragon 4 Gen 1, Android',
    desc_larga:
      "El Redmi Note 12 5G ofrece un excelente equilibrio entre precio y rendimiento. Con una pantalla AMOLED de 120Hz, conectividad 5G y una batería de 5000 mAh, es perfecto para quienes buscan rendimiento sin gastar de más.",
    precio: "299",
    opiniones: "4,6/5 705 opiniones",
    precio_descuento: "269",
    oferta: true,
    categoria: "Xiaomi",
    imagen: "img/Xiaomi5.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C"],

  },
  {
    nombre: "OPPO Find X7 Ultra",
    desc_corta:
      'OPPO Find X7 Ultra Negro volcán, 512 GB, 5G, 6.82" AMOLED QHD+ 120Hz, Snapdragon 8 Gen 3, Android',
    desc_larga:
      "El OPPO Find X7 Ultra combina diseño premium, potencia extrema y fotografía profesional. Su sistema de cámaras Hasselblad ofrece resultados espectaculares, mientras que la pantalla AMOLED QHD+ de 120Hz y el chip Snapdragon 8 Gen 3 garantizan una experiencia fluida y envolvente.",
    precio: "1299",
    opiniones: "4,8/5 312 opiniones",
    precio_descuento: "",
    oferta: false,
    categoria: "OPPO",
    imagen: "img/Oppo1.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C"],

  },
  {
    nombre: "OPPO Reno11 Pro 5G",
    desc_corta:
      'OPPO Reno11 Pro 5G Verde jade, 256 GB, 5G, 6.7" AMOLED FHD+ 120Hz, MediaTek Dimensity 8200, Android',
    desc_larga:
      "El OPPO Reno11 Pro 5G destaca por su elegante diseño y su excelente rendimiento. Con una cámara de retrato profesional, pantalla AMOLED de 120Hz y carga rápida SUPERVOOC de 80W, ofrece una experiencia completa para los amantes de la fotografía y la velocidad.",
    precio: "699",
    opiniones: "4,5/5 612 opiniones",
    precio_descuento: "649",
    oferta: true,
    categoria: "OPPO",
    imagen: "img/Oppo2.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C"],
  
  },
  {
    nombre: "OPPO Find N3 Flip",
    desc_corta:
      'OPPO Find N3 Flip Rosa oro, 256 GB, 5G, Pantalla AMOLED plegable 6.8", MediaTek Dimensity 9200, Android',
    desc_larga:
      'El OPPO Find N3 Flip redefine el concepto de móvil plegable con su diseño compacto, bisagra ultra resistente y triple cámara Hasselblad. Su pantalla AMOLED de 6.8" ofrece colores vibrantes y una experiencia visual única.',
    precio: "1099",
    opiniones: "4,4/5 489 opiniones",
    precio_descuento: "",
    oferta: false,
    categoria: "OPPO",
    imagen: "img/Oppo3.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C"],

  },
  {
    nombre: "OPPO A98 5G",
    desc_corta:
      'OPPO A98 5G Azul celeste, 256 GB, 5G, 6.72" LCD FHD+ 120Hz, Snapdragon 695, Android',
    desc_larga:
      "El OPPO A98 5G ofrece un rendimiento eficiente y una gran autonomía. Su pantalla de 120Hz garantiza fluidez, mientras que la cámara de 64 MP y la carga rápida de 67W SUPERVOOC lo convierten en un smartphone versátil y equilibrado.",
    precio: "399",
    opiniones: "4,2/5 234 opiniones",
    precio_descuento: "369",
    oferta: true,
    categoria: "OPPO",
    imagen: "img/Oppo4.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C"],

  },
  {
    nombre: "OPPO Find X6 Pro",
    desc_corta:
      'OPPO Find X6 Pro Marrón cuero, 256 GB, 5G, 6.82" AMOLED QHD+ 120Hz, Snapdragon 8 Gen 2, Android',
    desc_larga:
      'El OPPO Find X6 Pro combina innovación y lujo con un diseño en cuero vegano y un potente conjunto de cámaras Hasselblad. Su pantalla AMOLED QHD+ de 6.82" y el procesador Snapdragon 8 Gen 2 garantizan el máximo rendimiento.',
    precio: "1199",
    opiniones: "4,9/5 1023 opiniones",
    precio_descuento: "",
    oferta: false,
    categoria: "OPPO",
    imagen: "img/Oppo5.webp",
    colores: ["#FFFFFF", "#804000", "#9C9C9C"],
  },
];


///Mostrar tarjetas ////
function mostrarTarjetas(arrayProductos = productos) {
  let seccion = document.querySelector(".moviles");

  seccion.innerHTML = "";

  arrayProductos.forEach((p, indice) => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");
    const coloresHTML = p.colores.map((color) =>
          `<span style="display: inline-block;background-color: ${color}; width:15px; height:15px; border-radius: 50%; border: 1px solid #ccc; margin-right: 5px;"></span>`
      ).join("");
    let etiquetaOferta = "";
    if (p.oferta === true) {
      etiquetaOferta = '<div class="trending"><p>Trending</p></div>';
    } else {
      etiquetaOferta = "";
    }
    tarjeta.innerHTML += `
        <div style="display: flex; justify-content: left">
            <button class="btnFav">
              <svg class="iconoFav" xmlns="http://www.w3.org/2000/svg" height="20px" width="20px" viewBox="0 -960 960 960" fill="currentColor">
                <path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0-46-15.5-90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z"/>
              </svg>
            </button>
        </div>
            <img style="width:100%; padding-bottom: 10px" src="${p.imagen}" alt="">
            ${etiquetaOferta}
            <p class="telefonos">${p.desc_corta}</p>
            <p style="font-weight: 800; font-size:16px;">${p.precio} €</p>
            <p style= font-size:12px;>${p.opiniones}</p>
            <p style="color:green; font-weight: 600;">Envío gratis. Recíbelo mañana</p>
            <button class="botonCarrito" data-indice="${indice}">Añadir al carrito</button>
            <button class="botonVistaPrevia" data-indice=${indice}>Vista previa</button>
            <div>
                ${coloresHTML}
            </div>
            
`;
seccion.appendChild(tarjeta);

const btnFav = tarjeta.querySelector(".btnFav");
btnFav.addEventListener('click', () => {
  btnFav.classList.toggle('favorito');

});

///Agregar eventos a los botones de añadir al carrito

const botonCarrito = tarjeta.querySelector(".botonCarrito");
botonCarrito.addEventListener('click', (e) => {
  const productoSeleccionado = productos[indice];

  const item = elementosCarro.find(item => item.nombre === productoSeleccionado.nombre);
  if(item) {
    item.cantidad++;
  } else {
    elementosCarro.push({...productoSeleccionado, cantidad: 1});
  }

  e.target.textContent="Agregado";
  e.target.style.backgroundColor = 'gray';
  e.target.style.transition = '1s ease';

  mostrarCarrito();
  resumenCompra();
});

    
  });

  ///Parte del popup, vista previa
  const popup = document.querySelector(".popup");
  seccion.querySelectorAll(".botonVistaPrevia").forEach((boton, indice) => {
    boton.addEventListener('click', () => {
      const productoSeleccionado = productos[indice];
      overlay.style.display = 'block';
     popup.style.display = 'block';

     popup.innerHTML = `
     <div class="contenedor-cerrar-popup">
    <button class="cerrar-popup">X</button>
    </div>
    <div class="contenedor_popup">
    
    <div class="elementoVP">
            <div class="cont_img_popup">
                <img src="${productoSeleccionado.imagen}" alt="">
            </div>
            <div>
                <p>${productoSeleccionado.nombre}</p>
                <p>${productoSeleccionado.desc_corta}</p>
                <p>${productoSeleccionado.desc_larga}</p>
                <p style="font-weight:700;" >${productoSeleccionado.precio} €</p>
            </div>
        </div>
      </div>
    </div>
`;
//Cerrar popup
const cerrarPopup = document.querySelector('.cerrar-popup');
cerrarPopup.addEventListener('click', () => {
  overlay.style.display = 'none';
  popup.style.display = 'none';
  });
      
    });
  
  });
}

mostrarTarjetas();

/////Filtrar productos ///////
const filtrar = document.querySelector(".textoUsuario");

filtrar.addEventListener('input', () => {
  const texto = filtrar.value.toLowerCase().trim();
  console.log("Valor real del input:", texto.split(''));

  if (texto === '') {
    mostrarTarjetas();
  } else {
    const productosFiltrados = productos.filter((p) => p.desc_corta.toLowerCase().includes(texto));
    mostrarTarjetas(productosFiltrados);
  }

});

//////Burguer menu///////

const burgerMenu = document.querySelector(".burger-menu");
const lista = document.querySelector(".lista");
burgerMenu.addEventListener('click', () => {
  lista.classList.toggle("activo");

});

///////Carrito ///////

const carrito = document.querySelector(".carrito");
const botonCarrito = document.querySelectorAll(".botonCarrito");
const cesta = document.querySelector(".menu-carrito");
const overlay = document.querySelector(".overlay");

let elementosCarro = [];

//Mostrar productos en el carrito

function mostrarCarrito() {
  const productosCarro = document.querySelector(".lista-productos-carro");
  productosCarro.innerHTML = "";

  elementosCarro.forEach((p, indice) => {
    const itemCarro = document.createElement("div");
    itemCarro.classList.add("itemcarro");

    itemCarro.innerHTML += `
       <div style="display: flex;">
          <div style="width: 30%">
        <img src="${p.imagen}" alt="">
          </div>
    <div style="width: 70%; display: flex; gap: 5px;">
        <div>
            <p class="telefonos" style="font-size: 10px">${p.desc_corta}</p>
            <p style="font-weight: 800; font-size:16px;">${p.precio * p.cantidad} €</p>
            <div>
              <button class="restarCantidad">-</button>
              <span>${p.cantidad}</span>
              <button class="sumarCantidad">+</button>
            </div>
        </div>
        <button class="contenedor_papelera" data-indice="${indice}">
            <img class="papelera" src="./img/delete_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg" alt="">
        </button>
    </div>
    </div>
       
`;
    productosCarro.appendChild(itemCarro);

//Evento de activar botones

const btnRestar = itemCarro.querySelector(".restarCantidad");
const btnSumar = itemCarro.querySelector(".sumarCantidad");

btnSumar.addEventListener('click', () => {
  elementosCarro[indice].cantidad++;
  mostrarCarrito();
  resumenCompra();
});

btnRestar.addEventListener('click', () => {
  if(elementosCarro[indice].cantidad > 1){
  elementosCarro[indice].cantidad--;
  }
  mostrarCarrito();
  resumenCompra();
});

//Añadir eventos de eliminar

const botonEliminar = itemCarro.querySelector(".contenedor_papelera");
botonEliminar.addEventListener('click', (botonCarrito) =>{
  eliminarDelCarrito(indice);
  botonCarrito.target.textContent="Agregar al carrito";
  });
    
  });

}

//Eliminar producto del carrito

function eliminarDelCarrito(indice){
  elementosCarro.splice(indice, 1);
  mostrarCarrito();
  resumenCompra();
}

//Resumen de compra
function resumenCompra() {
  const finalCarrito = document.querySelector(".final-carrito");
  const totalUnidades = elementosCarro.reduce((acumulador, producto) => acumulador + producto.cantidad, 0);
  const totalPrecio = elementosCarro.reduce((acumulador, p) => acumulador + parseFloat(p.precio) * p.cantidad, 0);

  finalCarrito.innerHTML = `
  <div>
  <div style="display:flex; justify-content: space-between;">
    <p>Unidades</p>
    <p>${totalUnidades}</p>
  </div>
  <div style="display:flex; justify-content: space-between;">
    <p>Total(IVA incluido)</p>
    <p>${totalPrecio}</p>
  </div>
  </div>
  <div style="width:90%; margin: 0 auto;">
      <button>Ver artículos en tu cesta</button>
    </div>
  `;

}



//Cerrar carrito

const cerrarCarrito = document.querySelector('.cerrar-carrito');

cerrarCarrito.addEventListener('click', () => {
  overlay.style.display = 'none';
  cesta.classList.remove('activo');
});




//Abrir carrito
carrito.addEventListener('click', () => {
  cesta.classList.add('activo');
  overlay.style.display = 'block';
  mostrarCarrito();
  resumenCompra();
});


//Parte faq
const contenido = [
  {pregunta: "¿Qué es el mantenimiento preventivo de electrodomésticos?", respuesta: "El mantenimiento preventivo es un conjunto de acciones periódicas que se realizan para evitar averías y prolongar la vida útil de los electrodomésticos. Incluye limpieza interna, revisión de componentes críticos y comprobación del correcto funcionamiento."},
  {pregunta: "¿Por qué es importante que una empresa realice revisiones periódicas de sus equipos?", respuesta: "Porque reduce el riesgo de paradas inesperadas, optimiza el rendimiento y evita gastos elevados por reparaciones urgentes. Además, mejora la seguridad del entorno de trabajo y permite planificar mejor el uso de los recursos."},
  {pregunta: "¿Cada cuánto tiempo se recomienda revisar un sistema industrial o eléctrico?", respuesta: "Depende del tipo de instalación, pero de forma general se aconseja realizar una revisión completa cada 6 a 12 meses. En entornos de mucha carga o uso continuo, las revisiones pueden ser trimestrales para asegurar un rendimiento óptimo."}
];

const faq = document.querySelector(".faq");

contenido.forEach(e =>{
  faq.innerHTML += `
    <div>
      <div class="preguntasFaq">
        <h3>${e.pregunta}</h3>
        <button class="btnFaq">
          <img src="./img/arrow_drop_down_24dp_00000_FILL0_wght400_GRAD0_opsz24.svg" alt="">
        </button>
      </div>
      <div class="respuestasFaq">
      <p>${e.respuesta}</p>
      </div>
    </div>
  `;

});

const preguntasFaq = document.querySelectorAll(".preguntasFaq");
const respuestasFaq = document.querySelectorAll(".respuestasFaq");
const btnFaq = document.querySelectorAll(".btnFaq");

preguntasFaq.forEach((pregunta, indice) =>{
  pregunta.addEventListener('click', () =>{
    respuestasFaq[indice].classList.toggle("activarFaq");
    btnFaq[indice].classList.toggle("rotarbtnFaq");
    });
    
});
















