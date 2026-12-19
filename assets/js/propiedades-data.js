// Propiedades de Estudio MG.
// Datos copiados de estudiomg.uy (diciembre 2026), compartidos por la
// búsqueda de la home (propiedades.js) y la ficha de cada propiedad
// (propiedad.js). Fotos en assets/imgs/propiedades/<slug>/:
// 01.jpg, 02.jpg… (fotos), plano-01.jpg… (planos) y thumb.jpg (tarjeta).
// En la etapa de base de datos esto va a venir del servidor (PHP + MySQL).
(function () {
    var MG = window.MG = window.MG || {};

    MG.tipos = { casa: 'Casa', apartamento: 'Apartamento', terreno: 'Terreno', campo: 'Campo' };

    MG.esc = function (str) {
        return String(str).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    };

    MG.precio = function (p) {
        var simbolo = { USD: 'U$S ', EUR: '€ ', UYU: '$ ' }[p.moneda] || '';
        return simbolo + p.precio.toLocaleString('es-UY') + (p.operacion === 'alquiler' ? ' /mes' : '');
    };

    MG.foto = function (p, archivo) {
        return 'assets/imgs/propiedades/' + p.slug + '/' + archivo;
    };

    MG.propiedades = [
        {
            "id": 20450,
            "slug": "apartamento-en-venta-amplio-y-luminoso",
            "operacion": "venta",
            "tipo": "apartamento",
            "titulo": "Apartamento en Venta Amplio y Luminoso",
            "localidad": "Montevideo",
            "direccion": "Nicaragua 1828",
            "pais": "Uruguay",
            "precio": 139000,
            "moneda": "USD",
            "dormitorios": 2,
            "banos": 1,
            "ambientes": 0,
            "m2": 73,
            "m2Terreno": 0,
            "anio": 1930,
            "garajes": 0,
            "fotos": 10,
            "planos": 0,
            "comodidades": [],
            "descripcion": [
                "ESTUDIO MG VENDE",
                "Propiedad en zona de alta demanda!\nApartamento AL FRENTE ,de dos dormitorios con posbilidad de configurar tres con reforma mínima, un baño completo, living-comedor muy luminoso y ventilado, comedor, cocina definida con espacio para comedor diario, sector de lavadero separado. Ubicado en un segundo piso, acceso por escalera.",
                "Excelente oportunidad próximo a facultades, ubicación muy céntrica y de alta demanda para quienes buscan invertir.",
                "Datos de interés:\nGastos comunes $550\nContribución anual $3.000 aproximadamente\nImpuesto de Primara $1100 aproximadamente",
                "Precio U$S 135.000 + 3%+IVA de comisión inmobiliaria.",
                "Por visitas y consultas: 093.370.351"
            ],
            "notas": [
                "Los datos son proporcionados por los propietarios y se exonera a ESTUDIO MG por cualquier inconsistencia."
            ]
        },
        {
            "id": 20417,
            "slug": "propiedad-unica-en-san-luis",
            "operacion": "venta",
            "tipo": "casa",
            "titulo": "Propiedad única en San Luis",
            "localidad": "San Luis",
            "direccion": "",
            "pais": "Uruguay",
            "precio": 195000,
            "moneda": "USD",
            "dormitorios": 4,
            "banos": 2,
            "ambientes": 4,
            "m2": 165,
            "m2Terreno": 815,
            "anio": 2000,
            "garajes": 0,
            "fotos": 18,
            "planos": 0,
            "comodidades": [
                {
                    "grupo": "Detalles al aire libre",
                    "items": [
                        "Patio delantero",
                        "Patio trasero"
                    ]
                },
                {
                    "grupo": "Detalles interiores",
                    "items": [
                        "Cocina equipada"
                    ]
                },
                {
                    "grupo": "Otras",
                    "items": [
                        "Wifi"
                    ]
                }
            ],
            "descripcion": [
                "ESTUDIO MG VENDE PROPIEDAD DE CARACTERÍSTICAS ÚNICAS EN BALNEARIO SAN LUIS:",
                "UBICADA A TAN SOLO UNA CUADRA DE LA COSTA.",
                "LA PROPIEDAD ESTA FORMADA POR 3 PADRONES INDIVIDUALES CON POSIBILIDADES DE UNIFICACIÓN O UTILIZACIÓN POR SEPARADO PARA INVERSIÓN.",
                "DISTRIBUCIÓN DE LA CONSTRUCCIÓN:",
                "PADRÓN CENTRAL:\nCasa principal con 3 dormitorios, living-comedor con estufa a leña y aire acondicionado integrado a la cocina y un baño. En patio exterior cuenta con parrillero techado, patio lavadero al fondo y galpón.",
                "PADRON ESQUINA CON DIAGONAL MEXICO:",
                "El mismo se encuentra parquisado y tiene una construcción que oficia de garaje con espacio amplio, actualmente entra una camioneta doble cabina.",
                "PADRON ESQUINA CON CALLE ARTIGAS:",
                "Cuenta con una construcción de piedra y madera y techo de quincho, con amplio espacio con estufa a leña, construido tipo duplex con un baño.",
                "La propiedad se encuentra pronta para transferir con documentación en regla.\nPor consultas y coordinación de visitas comunicarse por las vías proporcionadas por Mercado Libre."
            ],
            "notas": [
                "Comercializa: ESTUDIO MG\nComisión: 3% más IVA",
                "Los datos son proporcionados por los propietarios exonerando de responsabilidad a ESTUDIO MG por cualquier inconsistencia con la realidad.",
                "La ubicación en el mapa se genera automáticamente y puede no ser exacta. Consulténos."
            ]
        },
        {
            "id": 20380,
            "slug": "oportunidad-en-balneario-san-luis",
            "operacion": "venta",
            "tipo": "casa",
            "titulo": "Oportunidad en Balneario San Luis",
            "localidad": "San Luis",
            "direccion": "San Luis",
            "pais": "Uruguay",
            "precio": 55000,
            "moneda": "USD",
            "dormitorios": 0,
            "banos": 1,
            "ambientes": 1,
            "m2": 26,
            "m2Terreno": 266,
            "anio": 2015,
            "garajes": 0,
            "fotos": 11,
            "planos": 0,
            "comodidades": [],
            "descripcion": [
                "MG VENDE PROPIEDAD EN BALNEARIO SAN LUIS",
                "Mono ambiente de 26 metros, muy buen espacio e iluminado, con posibilidad de tener un dormitorio cerrado con pequeña reforma, 1 baño completo, amplio jardín con frutales y otros.",
                "Por consultas y coordinación de visitas comunicarse por las vías proporcionadas por Mercado Libre."
            ],
            "notas": [
                "Comercializa: ESTUDIO MG\nComisión: 3% más IVA",
                "Los datos son proporcionados por los propietarios exonerando de responsabilidad a ESTUDIO MG por cualquier inconsistencia con la realidad.",
                "La ubicación en el mapa se genera automáticamente y puede no ser exacta. Consulténos."
            ]
        },
        {
            "id": 20344,
            "slug": "gran-propiedad-en-venta-en-atlantida",
            "operacion": "venta",
            "tipo": "casa",
            "titulo": "Gran propiedad en venta en Atlántida",
            "localidad": "Atlántida",
            "direccion": "Calle 7 y calle 24, Atlantida",
            "pais": "Uruguay",
            "precio": 225000,
            "moneda": "USD",
            "dormitorios": 4,
            "banos": 2,
            "ambientes": 6,
            "m2": 675,
            "m2Terreno": 237,
            "anio": 1990,
            "garajes": 2,
            "fotos": 25,
            "planos": 0,
            "comodidades": [
                {
                    "grupo": "Detalles al aire libre",
                    "items": [
                        "Patio delantero",
                        "Patio trasero"
                    ]
                },
                {
                    "grupo": "Detalles interiores",
                    "items": [
                        "Cocina equipada"
                    ]
                },
                {
                    "grupo": "Utilidades",
                    "items": [
                        "Electricidad"
                    ]
                }
            ],
            "descripcion": [
                "MG VENDE",
                "Propiedad de dos plantas en Atlántida:",
                "Cada planta tiene acceso por separado e individual. Constan de dos dormitorios y dos baños cada una, living-comedor muy amplio con estufa a leña y cocina definida.",
                "Garaje para dos autos, amplio fondo dividido en dos, uno con acceso exclusivo para planta baja y otro para planta alta."
            ],
            "notas": [
                "Comercializa: ESTUDIO MG\nComisión: 3% más IVA",
                "Los datos son proporcionados por los propietarios exonerando de responsabilidad a ESTUDIO MG por cualquier inconsistencia con la realidad.",
                "La ubicación en el mapa se genera automáticamente y puede no ser exacta. Consulténos."
            ],
            "lat": -34.769301337138,
            "lng": -55.760242325444
        },
        {
            "id": 20252,
            "slug": "apartamento-en-excelente-ubicacion-en-la-floresta",
            "operacion": "venta",
            "tipo": "apartamento",
            "titulo": "Apartamento en excelente ubicación en La Floresta",
            "localidad": "La Floresta",
            "direccion": "Avenida Treinta y Tres, La Floresta",
            "pais": "Uruguay",
            "precio": 119000,
            "moneda": "USD",
            "dormitorios": 2,
            "banos": 1,
            "ambientes": 0,
            "m2": 108,
            "m2Terreno": 51,
            "anio": 1994,
            "garajes": 0,
            "fotos": 13,
            "planos": 0,
            "comodidades": [
                {
                    "grupo": "Detalles al aire libre",
                    "items": [
                        "Patio delantero"
                    ]
                }
            ],
            "descripcion": [
                "MG VENDE\nApartamento en planta baja en La Floresta en ubicación preferencial a metros de todos los servicios.",
                "El apartamento consta de dos dormitorios y un baño, cocina con despensa y living comedor de buen tamaño.",
                "Cochera para un auto pequeño, patio exterior y parrillero."
            ],
            "notas": [
                "Comercializa: ESTUDIO MG\nComisión: 3% más IVA",
                "Los datos son proporcionados por los propietarios exonerando de responsabilidad a ESTUDIO MG por cualquier inconsistencia con la realidad.",
                "La ubicación en el mapa se genera automáticamente y puede no ser exacta. Consulténos."
            ]
        },
        {
            "id": 20228,
            "slug": "espectacular-terreno-en-la-floresta",
            "operacion": "venta",
            "tipo": "terreno",
            "titulo": "Espectacular terreno en La Floresta",
            "localidad": "La Floresta",
            "direccion": "Maciel y Avenida Rivera",
            "pais": "Uruguay",
            "precio": 92000,
            "moneda": "USD",
            "dormitorios": 0,
            "banos": 0,
            "ambientes": 0,
            "m2": 544,
            "m2Terreno": 0,
            "anio": 0,
            "garajes": 0,
            "fotos": 7,
            "planos": 0,
            "comodidades": [],
            "descripcion": [
                "MG VENDE\nEn ubicación inigualable, predio de 544m2 en pleno centro de La Floresta, totalmente al dia, nivelado, pronto para construir y con acceso a todos los servicios, acceso por calle de asfalto."
            ],
            "notas": [
                "Comercializa: ESTUDIO MG\nComisión: 3% más IVA",
                "Los datos son proporcionados por los propietarios exonerando de responsabilidad a ESTUDIO MG por cualquier inconsistencia con la realidad.",
                "La ubicación en el mapa se genera automáticamente y puede no ser exacta. Consulténos."
            ]
        },
        {
            "id": 20146,
            "slug": "se-vende-terreno-frente-ruta-interbalnearia",
            "operacion": "venta",
            "tipo": "campo",
            "titulo": "Se vende terreno frente Ruta Interbalnearia",
            "localidad": "Costa Azul",
            "direccion": "",
            "pais": "Uruguay",
            "precio": 119000,
            "moneda": "USD",
            "dormitorios": 0,
            "banos": 0,
            "ambientes": 0,
            "m2": 5162,
            "m2Terreno": 0,
            "anio": 0,
            "garajes": 0,
            "fotos": 14,
            "planos": 0,
            "comodidades": [],
            "descripcion": [
                "MG VENDE ESPECTACULAR PREDIO",
                "Lote de 5162m2, con gran proyección comercial, ideal inversión.",
                "Tiene 67 metros de frente a la Ruta Interbalnearia a la altura de Costa Azul, con acceso directo desde la ruta."
            ],
            "notas": [
                "Comercializa: ESTUDIO MG\nComisión: 3% más IVA",
                "Los datos son proporcionados por los propietarios exonerando de responsabilidad a ESTUDIO MG por cualquier inconsistencia con la realidad.",
                "La ubicación en el mapa se genera automáticamente y puede no ser exacta. Consulténos."
            ],
            "lat": -34.750655169963,
            "lng": -55.656154147949
        },
        {
            "id": 19972,
            "slug": "espectacular-propiedad-en-la-floresta",
            "operacion": "venta",
            "tipo": "casa",
            "titulo": "Espectacular propiedad en La Floresta",
            "localidad": "La Floresta",
            "direccion": "12 de octubre y Andres Echeveste",
            "pais": "Uruguay",
            "precio": 189000,
            "moneda": "USD",
            "dormitorios": 3,
            "banos": 2,
            "ambientes": 0,
            "m2": 411,
            "m2Terreno": 119,
            "anio": 0,
            "garajes": 2,
            "fotos": 26,
            "planos": 0,
            "comodidades": [
                {
                    "grupo": "Detalles al aire libre",
                    "items": [
                        "Garaje adjunto",
                        "Patio delantero",
                        "Patio trasero"
                    ]
                },
                {
                    "grupo": "Detalles interiores",
                    "items": [
                        "Cocina equipada"
                    ]
                }
            ],
            "descripcion": [
                "Espectacular propiedad en Balneario La Floresta. Construcción muy sólida de doble pared de ladrillo, en excelentes condiciones, pronta para habitar.",
                "La misma consta de:\nCasa principal:\n-Dos dormitorios con placard y aire acondicionado\n-Baño amplio\n-Living con estufa a leña\n-Cocina-comedor conectada con barbacoa cerrada con parrillero y kitchenette\n-Parrillero exterior\n-Trinchero de construcción liviana",
                "Apartamento al fondo:",
                "1 dormitorio con aire acondicionado\n-baño completo",
                "Cochera para dos autos, entradas por ambos lados de la esquina. Cuenta con circuito de alarma convencional y alarma perimetral. Quedan en total 5 aires acondicionados instalados y quedará equipada con parte del mobiliario existente."
            ],
            "notas": [
                "Comercializa: ESTUDIO MG\nComisión: 3% más IVA",
                "Los datos son proporcionados por los propietarios exonerando de responsabilidad a ESTUDIO MG por cualquier inconsistencia con la realidad.",
                "La ubicación en el mapa se genera automáticamente y puede no ser exacta. Consulténos."
            ],
            "lat": -34.759613238945,
            "lng": -55.669741630554
        },
        {
            "id": 19668,
            "slug": "villa-paradise",
            "operacion": "venta",
            "tipo": "casa",
            "titulo": "Villa Paradise",
            "localidad": "Benahavís (España)",
            "direccion": "Benahavis",
            "pais": "España",
            "precio": 3800000,
            "moneda": "EUR",
            "dormitorios": 6,
            "banos": 7,
            "ambientes": 0,
            "m2": 1915,
            "m2Terreno": 1038,
            "anio": 2024,
            "garajes": 0,
            "fotos": 14,
            "planos": 2,
            "comodidades": [],
            "descripcion": [
                "Bienvenido a la villa de sus sueños en la prestigiosa zona de Paraíso Alto de Benahavis, donde el lujo y la sofisticación se encuentran con vistas panorámicas y comodidades modernas. Esta exquisita villa, que se completará en agosto de 2024, presenta una combinación armoniosa de brillantez arquitectónica, tecnología innovadora y diseño impecable.\nSituada en una parcela de 1.915 m², esta villa cuenta con una impresionante superficie habitable de 1.038 m² repartida en tres niveles. Al entrar, quedará cautivado por la grandeza de la residencia. Con 6 habitaciones elegantemente decoradas y 6 lujosos baños, incluido un aseo para invitados, esta villa acomoda sin esfuerzo tanto a la familia como a los invitados. La villa tiene ventanas de doble altura y puertas de vidrio que inundan los interiores con luz natural, creando una conexión perfecta entre el interior y el exterior.\nLa villa cuenta con amplias áreas de estar y comedor, perfectas para celebrar reuniones o momentos familiares íntimos. Junto a este espacio se encuentra una cocina estilo americana de última generación, equipada con electrodomésticos de primera línea que prometen la excelencia culinaria.\nAl descender a la planta inferior, le espera un mundo de ocio y relax. Encontrará una bodega, un gimnasio completamente equipado, un spa relajante y una sauna rejuvenecedora.\nEn el exterior, una magnífica piscina ocupa un lugar central, completa con una cautivadora cascada. La superficie de la piscina está adornada con una piedra indonesia especial que no solo le da una estética exquisita sino que también purifica el agua, lo que refleja un compromiso con el lujo y la sostenibilidad.\nEsta villa es una sinfonía de comodidad e innovación. El acceso al elevador garantiza un movimiento sin esfuerzo entre los niveles, mientras que una habitación de invitados, un lavadero, una despensa y un vestidor independientes satisfacen todas sus necesidades. El garaje privado tiene capacidad para 3 vehículos, lo que garantiza la seguridad y la accesibilidad. La villa dispone de un sistema de videoportero digital, aire acondicionado y calefacción por suelo radiante. La villa se integra a la perfección con un sistema Smart Home, lo que le otorga un control sin esfuerzo sobre varios aspectos de su residencia. Una icónica chimenea de vidrio sirve tanto como fuente de calor funcional como pieza central artística. Los armarios empotrados ofrecen un amplio espacio de almacenamiento a la vez que mantienen la estética elegante de la villa.\nEnvuelta por los exuberantes paisajes de Paraíso Alto, esta villa disfruta de la proximidad a varios campos de golf de clase mundial, que satisfacen los deseos de los aficionados al golf.\nCabe destacar que la villa cuenta con una destacada calificación A en eficiencia energética, lo que representa un compromiso con la sostenibilidad y la vida responsable, ya que implementa un sistema de paneles solares que proporcionan a la villa una fuente de energía alternativa.\nParaíso Alto es un área bien desarrollada, conocida por su belleza natural, seguridad y alta calidad de vida. Y a poca distancia en coche de la vibrante vida nocturna y social de puerto\nBanús, colegios privados y supermercados.\nPlan de pagos:",
                "50% al final, cuando se firma la escritura pública\nIVA no incluido en el precio de la vivienda",
                "Depósito de 50.000 €",
                "20% en 30 días después de la reserva",
                "30% durante la construcción"
            ],
            "notas": []
        },
        {
            "id": 19593,
            "slug": "campo-con-costa-de-arroyo",
            "operacion": "venta",
            "tipo": "campo",
            "titulo": "Campo con costa de arroyo",
            "localidad": "Estación Tapia",
            "direccion": "Camino Vecinal",
            "pais": "Uruguay",
            "precio": 210000,
            "moneda": "USD",
            "dormitorios": 0,
            "banos": 0,
            "ambientes": 0,
            "m2": 0,
            "m2Terreno": 0,
            "anio": 0,
            "garajes": 0,
            "superficie": "29 ha",
            "fotos": 9,
            "planos": 0,
            "comodidades": [
                {
                    "grupo": "Utilidades",
                    "items": [
                        "Electricidad"
                    ]
                }
            ],
            "descripcion": [
                "MG VENDE CAMPO CON COSTA AL ARROYO",
                "Ubicado en Estación Tapia, con acceso directo por camino vecinal, llega la luz eléctrica, son en total 29 HAS con un indice CONEAT DE 100."
            ],
            "notas": [
                "Comercializa: ESTUDIO MG\nComisión: 3% más IVA",
                "Los datos son proporcionados por los propietarios exonerando de responsabilidad a ESTUDIO MG por cualquier inconsistencia con la realidad.",
                "La ubicación en el mapa se genera automáticamente y puede no ser exacta. Consulténos."
            ],
            "lat": -34.57464153469921,
            "lng": -55.76810359954835
        },
        {
            "id": 19510,
            "slug": "espectacular-propiedad-en-rambla-de-la-floresta",
            "operacion": "venta",
            "tipo": "casa",
            "titulo": "Espectacular propiedad en Rambla de La Floresta",
            "localidad": "La Floresta",
            "direccion": "Rambla Doctor Perea",
            "pais": "Uruguay",
            "precio": 500000,
            "moneda": "USD",
            "dormitorios": 17,
            "banos": 11,
            "ambientes": 20,
            "m2": 850,
            "m2Terreno": 0,
            "anio": 1950,
            "garajes": 6,
            "fotos": 17,
            "planos": 3,
            "comodidades": [
                {
                    "grupo": "Detalles al aire libre",
                    "items": [
                        "Patio delantero",
                        "Patio trasero"
                    ]
                },
                {
                    "grupo": "Detalles interiores",
                    "items": [
                        "Cocina equipada"
                    ]
                },
                {
                    "grupo": "Utilidades",
                    "items": [
                        "Electricidad"
                    ]
                }
            ],
            "descripcion": [
                "SE VENDE ESPECTACULAR PROPIEDAD EN BALNEARIO LA FLORESTA.",
                "UBICACIÓN INIGUALABLE FRENTE AL MAR.",
                "La propiedad consta de dos padrones individuales con múltiples construcciones, formando un total de 850m2 construidos.",
                "Cuenta con una parte recientemente reformada, la cual tiene:\nPlanta baja:",
                "salón de usos múltiples\n-dos baños, uno de ellos accesible.\n-con vistas al mar\n-barbacoa con parrillero\nPlanta alta:",
                "apartamento con baño, un dormitorio y kitchenette, con instalación AA.\n-apartamento con dos dormitorios, cocina y baño, con instalación AA.\n-con vistas al mar",
                "Propiedad a reciclar:",
                "Construcción principal con 17 habitaciones y 11 baños.\nEspacio tipo hall entrada con estufa a leña todo vidriado con vistas al mar, galería, con accesos laterales a los patios, cocina y depósito",
                "Construcción de 2 dormitorios al fondo con baño y cocina, también a reciclar."
            ],
            "notas": [
                "Comercializa: ESTUDIO MG\nComisión: 3% más IVA",
                "Los datos son proporcionados por los propietarios exonerando de responsabilidad a ESTUDIO MG por cualquier inconsistencia con la realidad."
            ],
            "lat": -34.761430725328,
            "lng": -55.676924586296
        }
    ];
})();
