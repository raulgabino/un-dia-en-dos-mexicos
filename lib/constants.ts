export const COLORS = {
  bg: "#0a0a0f",
  bgCard: "#12121a",
  text: "#e8e4df",
  textMuted: "#8a8580",
  d1: "#e85d3a",
  d10: "#3a8ee8",
  gold: "#d4a853",
  vizGrid: "#1a1a24",
  vizAxis: "#4a4a5a",
} as const;

export interface SceneStep {
  subStep: number;
  sofia: string;
  rodrigo: string;
  dato: string;
}

export interface SceneConfig {
  id: string;
  time: string;
  title: string;
  image?: string;
  steps: SceneStep[];
}

export const SCENES: SceneConfig[] = [
  {
    id: "hero",
    time: "",
    title: "Un Día en Dos Méxicos",
    steps: [
      {
        subStep: 0,
        sofia: "",
        rodrigo: "",
        dato: "",
      },
    ],
  },
  {
    id: "desayuno",
    time: "06:30",
    title: "Desayuno",
    image: "/images/desayuno.jpg",
    steps: [
      {
        subStep: 0,
        sofia:
          "Sofía sale a comprar tortillas y huevo al mercado de su colonia. Es lo que puede pagar.",
        rodrigo:
          "Rodrigo desayuna en casa: fruta importada, café de especialidad y pan artesanal.",
        dato: "",
      },
      {
        subStep: 1,
        sofia: "",
        rodrigo: "",
        dato: "Pero los productos básicos que compra Sofía tienen un sobreprecio oculto. Las verduras cuestan 30% más de lo que deberían y las tortillas 26% más — por falta de competencia en el mercado.",
      },
      {
        subStep: 2,
        sofia: "",
        rodrigo: "",
        dato: "Este sobreprecio golpea más a los que menos tienen. El decil más pobre pierde hasta 5.4% de su ingreso por estos sobreprecios, mientras que el más rico apenas pierde 1.4%.",
      },
    ],
  },
  {
    id: "transporte",
    time: "07:30",
    title: "Camino al trabajo",
    image: "/images/transporte.jpg",
    steps: [
      {
        subStep: 0,
        sofia:
          "Sofía toma un microbús que tarda 90 minutos. Paga $12 pesos.",
        rodrigo:
          "Rodrigo maneja su auto 25 minutos hasta la oficina corporativa.",
        dato: "",
      },
      {
        subStep: 1,
        sofia: "",
        rodrigo: "",
        dato: "De cada $100 pesos que Sofía gasta en transporte, $14.54 son sobreprecio por falta de competencia. Es dinero que sale de su bolsillo y nunca regresa.",
      },
    ],
  },
  {
    id: "trabajo",
    time: "08:30",
    title: "Llegando al trabajo",
    image: "/images/trabajo.jpg",
    steps: [
      {
        subStep: 0,
        sofia:
          "Sofía llega al tianguis donde vende ropa. No tiene contrato, ni seguro, ni prestaciones. Es parte del 56% de trabajadores informales en México.",
        rodrigo:
          "Rodrigo entra a la torre corporativa de una empresa que domina su sector. Tiene seguro médico, AFORE y aguinaldo.",
        dato: "",
      },
      {
        subStep: 1,
        sofia: "",
        rodrigo: "",
        dato: "La informalidad no es elección: sectores como el comercio (62%) y la construcción (72%) simplemente no ofrecen empleos formales suficientes. La participación laboral — lo que le toca al trabajador de lo que produce — varía enormemente entre sectores.",
      },
    ],
  },
  {
    id: "jornada",
    time: "12:00",
    title: "La jornada",
    steps: [
      {
        subStep: 0,
        sofia:
          "A mediodía, Sofía ha trabajado 5 horas sin descanso. Cada año produce más por hora, pero gana lo mismo.",
        rodrigo:
          "Rodrigo revisa los reportes trimestrales. Las utilidades crecen, los bonos también.",
        dato: "",
      },
      {
        subStep: 1,
        sofia: "",
        rodrigo: "",
        dato: "En México, la productividad laboral ha subido en la mayoría de los 86 sectores manufactureros... pero los salarios no acompañaron. Los trabajadores producen más y ganan menos.",
      },
    ],
  },
  {
    id: "comida",
    time: "14:00",
    title: "Hora de comer",
    steps: [
      {
        subStep: 0,
        sofia:
          "Sofía come en un puesto: pollo con arroz por $60 pesos. El pollo tiene 14% de sobreprecio, la carne de res 8%.",
        rodrigo:
          "Rodrigo come en un restaurante corporativo. El costo lo absorbe la empresa.",
        dato: "",
      },
      {
        subStep: 1,
        sofia: "",
        rodrigo: "",
        dato: "La pérdida de bienestar por sobreprecios ha sido constante durante casi 20 años (2002-2020). No importa cuándo mires los datos: los más pobres siempre pierden proporcionalmente más.",
      },
    ],
  },
  {
    id: "banco",
    time: "16:00",
    title: "El banco",
    steps: [
      {
        subStep: 0,
        sofia:
          "Sofía no tiene cuenta bancaria. Si necesita un préstamo, recurre a tandas o al fiado. El sistema financiero no está diseñado para ella.",
        rodrigo:
          "Rodrigo revisa su portafolio de inversiones desde la app de su banco. Sus rendimientos crecen cada trimestre.",
        dato: "",
      },
      {
        subStep: 1,
        sofia: "",
        rodrigo: "",
        dato: "Los bancos en México han multiplicado sus ingresos por intereses: de $313 mil millones en 2000 a $963 mil millones en 2019. El margen financiero — lo que se quedan — creció 7 veces. Las comisiones cobradas, también.",
      },
    ],
  },
  {
    id: "empresa",
    time: "17:30",
    title: "Los gigantes",
    steps: [
      {
        subStep: 0,
        sofia:
          "Sofía compite contra cadenas que tienen el poder de fijar precios. Su tianguis lucha por sobrevivir.",
        rodrigo:
          "La empresa de Rodrigo lleva décadas entre las más grandes del país. Los mismos nombres, una y otra vez.",
        dato: "",
      },
      {
        subStep: 1,
        sofia: "",
        rodrigo: "",
        dato: "Las mismas empresas dominan la economía mexicana desde hace 45 años. Petróleos Mexicanos y Grupo Carso han estado en el top cada año desde 1975. FEMSA, 42 años. La movilidad económica es una ilusión.",
      },
    ],
  },
  {
    id: "noche",
    time: "21:00",
    title: "La noche",
    image: "/images/noche.jpg",
    steps: [
      {
        subStep: 0,
        sofia:
          "Sofía regresa a casa después de 12 horas. Cuenta lo que ganó hoy. Mañana será igual.",
        rodrigo:
          "Rodrigo llega a casa, cena con su familia. Piensa en las vacaciones de fin de año.",
        dato: "",
      },
      {
        subStep: 1,
        sofia: "",
        rodrigo: "",
        dato: "México se divide en 6 estratos: desde pobreza muy alta hasta clase alta. El ingreso mediano de la clase alta es 25 veces mayor que el de pobreza muy alta. Y la distancia entre ambos no se cierra: se ensancha.",
      },
    ],
  },
  {
    id: "epilogo",
    time: "00:00",
    title: "No es normal",
    steps: [
      {
        subStep: 0,
        sofia: "",
        rodrigo: "",
        dato: "Esto no es normal. La desigualdad en México no es inevitable — es el resultado de reglas del juego que benefician a unos pocos. Pero las reglas se pueden cambiar.",
      },
    ],
  },
];
