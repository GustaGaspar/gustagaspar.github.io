@echo off
cd /d "%~dp0"
echo Portfolio em http://127.0.0.1:8794 - feche esta janela para encerrar.
start "" http://127.0.0.1:8794/
node ver.js
