# Etapa 1: Base ligera de Nginx
FROM nginx:1.25-alpine

# Copiar la configuracion personalizada de Nginx
COPY default.conf /etc/nginx/conf.d/default.conf

# Copiar los archivos del frontend al directorio de Nginx
COPY index.html /usr/share/nginx/html/
COPY app.js /usr/share/nginx/html/

# Configurar minimo privilegio (no correr como root)
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chmod -R 755 /usr/share/nginx/html && \
    chown -R nginx:nginx /var/cache/nginx && \
    chown -R nginx:nginx /var/log/nginx && \
    chown -R nginx:nginx /etc/nginx/conf.d

RUN touch /var/run/nginx.pid && chown nginx:nginx /var/run/nginx.pid

# Cambiar al usuario sin privilegios
USER nginx

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]