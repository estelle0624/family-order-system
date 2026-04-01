#!/bin/bash

# 家庭点菜系统 - 本地服务器启动脚本

echo "==================================="
echo "  家庭点菜系统 - 本地服务器"
echo "==================================="
echo ""

# 获取本机IP地址
LOCAL_IP=$(ipconfig getifaddr en0)
if [ -z "$LOCAL_IP" ]; then
    LOCAL_IP=$(ipconfig getifaddr en1)
fi

echo "正在启动服务器..."
echo ""

# 检查Python是否安装
if command -v python3 &> /dev/null; then
    echo "✅ 使用 Python 3 启动服务器"
    echo ""
    echo "📱 在同一WiFi下，其他人可以通过以下地址访问："
    echo "   http://$LOCAL_IP:8000"
    echo ""
    echo "💻 你自己也可以访问："
    echo "   http://localhost:8000"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo "==================================="
    echo ""
    cd /Users/yinxinyuan/WorkBuddy/20260401164011
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ 使用 Python 启动服务器"
    echo ""
    echo "📱 在同一WiFi下，其他人可以通过以下地址访问："
    echo "   http://$LOCAL_IP:8000"
    echo ""
    echo "💻 你自己也可以访问："
    echo "   http://localhost:8000"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo "==================================="
    echo ""
    cd /Users/yinxinyuan/WorkBuddy/20260401164011
    python -m http.server 8000
else
    echo "❌ 错误：未找到 Python"
    echo ""
    echo "请先安装 Python 3："
    echo "   1. 访问 https://www.python.org/downloads/"
    echo "   2. 下载并安装 Python 3"
    echo "   3. 重新运行此脚本"
    exit 1
fi
