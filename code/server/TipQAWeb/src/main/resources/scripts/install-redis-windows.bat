@echo off
REM Redis Installation Script for Windows/WSL
REM This script installs Redis on Windows using WSL (Windows Subsystem for Linux)

echo ============================================
echo TIP QA Redis Infrastructure Setup
echo Installing Redis for Windows/WSL Environment
echo ============================================

REM Check if WSL is available
echo Checking WSL availability...
wsl --status >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: WSL is not available or not installed
    echo Please install WSL first: https://docs.microsoft.com/en-us/windows/wsl/install
    pause
    exit /b 1
)

echo WSL is available. Proceeding with Redis installation...

REM Install Redis through WSL
echo Installing Redis in WSL...
wsl sudo apt update
wsl sudo apt install -y redis-server

REM Configure Redis for external connections
echo Configuring Redis for TIP QA integration...
wsl sudo sed -i 's/bind 127.0.0.1 ::1/bind 0.0.0.0/' /etc/redis/redis.conf
wsl sudo sed -i 's/protected-mode yes/protected-mode no/' /etc/redis/redis.conf
wsl sudo sed -i 's/# maxmemory <bytes>/maxmemory 256mb/' /etc/redis/redis.conf
wsl sudo sed -i 's/# maxmemory-policy noeviction/maxmemory-policy allkeys-lru/' /etc/redis/redis.conf

REM Enable Redis logging
wsl sudo sed -i 's/# logfile ""/logfile \/var\/log\/redis\/redis-server.log/' /etc/redis/redis.conf
wsl sudo mkdir -p /var/log/redis
wsl sudo chown redis:redis /var/log/redis

REM Start Redis service
echo Starting Redis service...
wsl sudo service redis-server start

REM Enable Redis to start on boot
wsl sudo systemctl enable redis-server

REM Test Redis installation
echo Testing Redis installation...
wsl redis-cli ping
if %errorlevel% equ 0 (
    echo SUCCESS: Redis is running and responding to ping
) else (
    echo WARNING: Redis may not be responding correctly
)

REM Create Redis management scripts
echo Creating Redis management scripts...

REM Start Redis script
echo @echo off > start-redis.bat
echo echo Starting Redis via WSL... >> start-redis.bat
echo wsl sudo service redis-server start >> start-redis.bat
echo wsl redis-cli ping >> start-redis.bat

REM Stop Redis script  
echo @echo off > stop-redis.bat
echo echo Stopping Redis via WSL... >> stop-redis.bat
echo wsl sudo service redis-server stop >> stop-redis.bat

REM Redis status script
echo @echo off > redis-status.bat
echo echo Checking Redis status via WSL... >> redis-status.bat
echo wsl sudo service redis-server status >> redis-status.bat
echo wsl redis-cli ping >> redis-status.bat

REM Display connection information
echo.
echo ============================================
echo Redis Installation Complete!
echo ============================================
echo.
echo Redis Connection Details:
echo   Host: localhost
echo   Port: 6379
echo   WSL Command: wsl redis-cli
echo.
echo Management Scripts Created:
echo   start-redis.bat   - Start Redis service
echo   stop-redis.bat    - Stop Redis service  
echo   redis-status.bat  - Check Redis status
echo.
echo To connect from Windows applications:
echo   Host: localhost or 127.0.0.1
echo   Port: 6379
echo   No authentication required (development setup)
echo.
echo Security Note: This is a development configuration.
echo For production, enable authentication and configure
echo appropriate security settings.
echo ============================================

pause