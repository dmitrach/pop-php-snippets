FROM php:8.3-cli-bookworm

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        nodejs npm xvfb xauth \
        libglib2.0-0 libnss3 libatk1.0-0 libatk-bridge2.0-0 \
        libx11-xcb1 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 \
        libgbm1 libasound2 libatspi2.0-0 libxkbcommon0 libgtk-3-0 \
        libdrm2 libxshmfence1 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace
COPY package.json package-lock.json* ./
RUN npm ci
COPY . .
CMD ["sh", "-c", "xvfb-run -a npm run test:all"]
