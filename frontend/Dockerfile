FROM nginx:alpine

COPY index.html /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

# Custom nginx config to proxy API calls
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80