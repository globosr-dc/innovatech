 Innovatech - Arquitectura Multi-Capa en AWS con Kubernetes (EKS) y CI/CD

Repositorio oficial de **Innovatech** Este proyecto despliega una aplicación robusta de tres capas (Frontend, Backend y Base de Datos) diseñada bajo estándares modernos de DevOps, utilizando contenedores, orquestación en la nube y automatización de despliegue continuo.

---

Arquitectura del Sistema

La aplicación está diseñada para operar con alta disponibilidad y escalabilidad automática en **Amazon Web Services (AWS)** utilizando los siguientes componentes:

* **Frontend:** Aplicación web servida mediante **Nginx** en el puerto `80`, expuesta a internet a través de un **AWS Application Load Balancer**.
* **Backend:** API REST construida en Node.js/Express operando en el puerto `3000`, encargada de procesar la lógica de negocio.
* **Base de Datos:** Motor **MySQL** en el puerto `3306` para el almacenamiento persistente de datos.

---

 Tecnologías y Herramientas Utilizadas

* **Docker & Docker Compose:** Para la contenerización y pruebas locales de cada microservicio.
* **Amazon ECR (Elastic Container Registry):** Como registro privado para almacenar las imágenes de Docker optimizadas.
* **Amazon EKS (Elastic Kubernetes Service):** Clúster administrado de Kubernetes para la orquestación y gestión de los contenedores.
* **GitHub Actions:** Pipeline de CI/CD para automatizar las pruebas, la compilación de imágenes y el despliegue directo en AWS.

---

Características Avanzadas 

 Alta Disponibilidad y Escalabilidad (HPA)
El Frontend cuenta con una política de **Horizontal Pod Autoscaler (HPA)** que mantiene un mínimo de `2` réplicas en ejecución para tolerancia a fallos y escala automáticamente hasta un máximo de `5` réplicas si el uso de CPU supera el `70%`.

Pipeline de CI/CD Automatizado
Cada vez que se realiza un `git push` a la rama principal, GitHub Actions ejecuta los siguientes pasos de forma segura utilizando variables de entorno protegidas:
1. Configura el entorno de AWS mediante credenciales temporales.
2. Compila las imágenes de Docker para el Front, Back y DB.
3. Empuja (*push*) las imágenes actualizadas hacia Amazon ECR.
4. Actualiza el clúster de EKS (`devopseks`) mediante un `rollout restart` progresivo, garantizando **cero tiempo de inactividad** (*Zero-Downtime Deployment*).

---
