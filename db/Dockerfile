FROM mysql:8.0

# Definir variables de entorno por defecto (Kubernetes las puede sobrescribir)
ENV MYSQL_ROOT_PASSWORD=rootpassword
ENV MYSQL_DATABASE=innovatech_db

# Copiar el script de inicialización a la carpeta mágica de MySQL
COPY init.sql /docker-entrypoint-initdb.d/

EXPOSE 3306