# 🌐 Entorno Interactivo con A-Frame

Este proyecto es una página web desarrollada con **[A-Frame](https://aframe.io)**, un framework basado en **Three.js** que permite crear entornos 3D y experiencias de realidad virtual directamente en el navegador.

---

## 🧩 Descripción del Proyecto

El entorno cuenta con **tres elementos interactivos** principales dentro de la escena 3D.  
Cada uno permite al usuario **interactuar y cambiar el color de fondo** del entorno en tiempo real, generando una experiencia inmersiva y dinámica.

El objetivo del proyecto es explorar las capacidades de A-Frame para crear interactividad visual simple, combinando HTML, componentes 3D y eventos de usuario.

---

## 🎮 Funcionalidades

- 🌈 **Cambio de color del fondo** mediante la interacción con objetos 3D.
- 🧱 **Tres elementos** distribuidos en el espacio (por ejemplo: cubo, esfera y cilindro).
- 🖱️ **Eventos de clic o mirada (gaze)** para disparar los cambios de color.
- 📱 Compatible con navegadores modernos y dispositivos móviles con soporte WebXR.

---

## 🛠️ Tecnologías Utilizadas

- [A-Frame](https://aframe.io)
- HTML5 / CSS3 / JavaScript
- Certificados SSL para habilitar el uso de librerías WebXR

---

## 🔐 Configuración de SSL

Para poder utilizar A-Frame y las librerías de **realidad virtual**, es necesario que el sitio funcione bajo **HTTPS**.  
Por eso, se configuró un **certificado SSL** local o a través de un hosting seguro.

### Generación de certificado (opción local)
Si trabajás localmente, podés crear un certificado autofirmado con OpenSSL:

```bash
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout localhost.key -out localhost.crt
