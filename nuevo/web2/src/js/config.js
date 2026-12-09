// Configuración centralizada de rutas, cámaras y presets de iluminación
export const SCENE_CONFIG = {
  // Ruta relativa donde debes colocar tu archivo .glb exportado desde Blender
  modelPath: '../assets/models/mazinger_escena.glb',

  cameras: {
    cinematic: {
      name: 'Vista Cinemática',
      position: [-14, 95, 150],
      target: [0, 55, 0],
      fov: 54.9
    },
    low: {
      name: 'Contrapicado Heroico',
      position: [-16, 12, 52],
      target: [0, 48, 15],
      fov: 50
    },
    head: {
      name: 'Detalle Cabeza / Pilder',
      position: [12, 82, 46],
      target: [0, 74, 15],
      fov: 42
    },
    street: {
      name: 'Nivel de Calle',
      position: [18, 6, 95],
      target: [0, 38, 10],
      fov: 58
    }
  },

  lightingPresets: {
    day: {
      skyColor: 0x9fb6d4,
      fogDensity: 0.0035,
      hemiSky: 0xd6e6ff,
      hemiGround: 0x4a4f55,
      hemiIntensity: 1.1,
      sunColor: 0xfff0d8,
      sunIntensity: 2.6,
      sunPos: [-90, 170, 120]
    },
    sunset: {
      skyColor: 0xd97757,
      fogDensity: 0.0042,
      hemiSky: 0xffb482,
      hemiGround: 0x3b2d38,
      hemiIntensity: 0.95,
      sunColor: 0xff8c42,
      sunIntensity: 3.1,
      sunPos: [-140, 65, 110]
    },
    night: {
      skyColor: 0x0b132b,
      fogDensity: 0.0048,
      hemiSky: 0x3a506b,
      hemiGround: 0x1c2541,
      hemiIntensity: 0.75,
      sunColor: 0x8ecae6,
      sunIntensity: 1.4,
      sunPos: [80, 150, -90]
    }
  }
};
