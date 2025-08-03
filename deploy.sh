#!/bin/bash

# 火星项目一键部署脚本
# 部署 dist/* 内容到宝塔服务器

set -e  # 遇到错误立即退出

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# FTP配置
FTP_HOST="82.157.192.181"
FTP_PORT="21"
FTP_USER="mars_hezhiwei"
FTP_PASS="123456"
REMOTE_DIR="/www/wwwroot/mars.hezhiwei.online"
LOCAL_DIR="./frontend/dist"

echo -e "${YELLOW}🚀 开始部署火星项目...${NC}"

# 检查本地dist目录是否存在
if [ ! -d "$LOCAL_DIR" ]; then
    echo -e "${RED}❌ 错误: dist目录不存在！请先构建项目。${NC}"
    exit 1
fi

# 检查dist目录是否为空
if [ -z "$(ls -A $LOCAL_DIR)" ]; then
    echo -e "${RED}❌ 错误: dist目录为空！请先构建项目。${NC}"
    exit 1
fi

echo -e "${YELLOW}📁 检查到本地文件:${NC}"
ls -la $LOCAL_DIR

# 检查lftp是否安装
if ! command -v lftp &> /dev/null; then
    echo -e "${YELLOW}⚠️  lftp未安装，正在安装...${NC}"
    sudo apt-get update && sudo apt-get install -y lftp
fi

echo -e "${YELLOW}📡 连接到FTP服务器: $FTP_HOST${NC}"

# 使用lftp进行文件上传
lftp -c "
set ftp:list-options -a;
set ftp:ssl-allow no;
set ftp:passive-mode yes;
open ftp://$FTP_USER:$FTP_PASS@$FTP_HOST:$FTP_PORT;
lcd $LOCAL_DIR;
echo '正在同步文件到服务器...';
mirror --reverse --delete --verbose .;
echo '文件同步完成！';
quit;
"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ 部署成功！${NC}"
    echo -e "${GREEN}🌐 访问地址: https://mars.hezhiwei.online${NC}"
    echo -e "${YELLOW}📊 部署统计:${NC}"
    echo "   本地目录: $LOCAL_DIR"
    echo "   远程目录: $REMOTE_DIR"
    echo "   部署时间: $(date)"
else
    echo -e "${RED}❌ 部署失败！请检查网络连接和FTP配置。${NC}"
    exit 1
fi