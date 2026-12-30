FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY security-common.inc /etc/nginx/conf.d/security-common.inc
COPY index.html /usr/share/nginx/html/index.html
COPY ava /usr/share/nginx/html/ava
COPY estatistica /usr/share/nginx/html/estatistica
COPY psicometria /usr/share/nginx/html/psicometria
EXPOSE 3000
