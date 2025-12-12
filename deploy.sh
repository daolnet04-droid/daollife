#!/bin/bash
# 배포 스크립트: 빌드 후 권한 설정

cd /home/ubuntu/do2

# 빌드 전 권한 설정 (빌드 실패 방지)
sudo chown -R ubuntu:ubuntu dist 2>/dev/null || true

# 빌드
npm run build

# 권한 설정
sudo chown -R www-data:www-data dist
sudo chmod -R 755 dist

echo "배포 완료!"



