#!/bin/bash
# Đợt tranh 4: Lành và bé Tâm đang ngủ, đặt lên giường và nôi ở cảnh buồng đêm. Bỏ qua file đã có.
OUT=~/projects/bua-lo-ban-2/design/raw
SP="hand-painted digital illustration, muted desaturated colors, dark teal shadows and warm sepia highlights, fine painterly detail, centered, isolated on a flat pure white background, no bed, no furniture, no ground shadow, no text, no border"
gen(){ [ -f "$OUT/$1.png" ] && return; (cd ~/douyin-vi && . .venv/bin/activate && python gen_image.py "$2" "$OUT/$1.png"); ls -la "$OUT/$1.png" 2>/dev/null; }
gen lanh_ngu "2D game sprite, wide horizontal: a Vietnamese woman aged 26 in 1946 peacefully asleep lying on her side, turned away from the viewer, head on the left, black hair in a low bun, covered to the shoulder by a dark indigo cotton blanket, straight-on side view at eye level, $SP"
gen tam_ngu "2D game sprite, wide horizontal: a five year old Vietnamese boy peacefully asleep lying on his back, head on the left, short black hair, covered to the chest by a small brown cotton blanket, straight-on side view at eye level, $SP"
echo DONE4
