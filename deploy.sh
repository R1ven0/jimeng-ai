#!/bin/bash
echo "=== 即梦AI 阿里云部署脚本 ==="

REMOTE_USER="root"
REMOTE_HOST="你的服务器IP"
REMOTE_PATH="/usr/share/nginx/html"

echo "[1/4] 构建生产版本..."
npm run build

echo "[2/4] 上传dist文件到阿里云服务器..."
scp -r dist/* ${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_PATH}/

echo "[3/4] 上传Nginx配置..."
scp nginx.conf ${REMOTE_USER}@${REMOTE_HOST}:/etc/nginx/conf.d/jimeng.conf

echo "[4/4] 重启Nginx..."
ssh ${REMOTE_USER}@${REMOTE_HOST} "nginx -t && nginx -s reload"

echo "=== 部署完成！==="
echo "访问 http://${REMOTE_HOST} 查看效果"
