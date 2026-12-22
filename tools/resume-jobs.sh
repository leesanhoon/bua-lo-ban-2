#!/bin/bash
# Bật lại mọi việc nền đã tạm dừng khi làm game (chạy khi phần 2 đã phát hành).
set -e
crontab -l | sed -E 's/^#PAUSE-(BLB2|GAME-2112) //' | crontab -
rm -f ~/douyin-vi/work/yt_pause
echo "còn bị dừng: $(crontab -l | grep -cE '^#PAUSE-(BLB2|GAME-2112)' || true)"
