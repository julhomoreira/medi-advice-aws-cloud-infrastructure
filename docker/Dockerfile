# Medi-Advice static website: container image
# Author: Julho César (CCT College Dublin, Cloud Services CA2)
#
# Build from the project root (not from inside docker/):
#   docker build -f docker/Dockerfile -t medi-advice:1.0 .
#
# Run locally, then open http://localhost:8080:
#   docker run --rm -p 8080:80 medi-advice:1.0

FROM nginx:alpine

LABEL maintainer="Julho César (CCT College Dublin, Cloud Services CA2)" \
      description="Medi-Advice fictional healthcare demonstration website" \
      version="1.0"

# Copy the website folder only. The .dockerignore file keeps documentation
# and infrastructure files out of the image.
COPY website/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
