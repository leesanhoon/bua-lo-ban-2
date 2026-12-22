#!/bin/bash
# Đợt tranh 2: vườn sau, nhà kho, dáng cúi, người đứng trong cảnh. Bỏ qua file đã có.
OUT=~/projects/bua-lo-ban-2/design/raw
STYLE="hand-painted digital illustration, muted desaturated colors, dark teal shadows and warm sepia highlights, fine painterly detail, eerie quiet atmosphere"
BG="2D horror adventure game background, wide 16:9 landscape, straight-on side view like a theater stage cross-section, camera at eye level, flat horizontal floor occupying the bottom 15 percent of the image, $STYLE, rural central Vietnam in 1946, no people, no characters, no text, no letters, no watermark, no UI"
SP="full body character sprite for a 2D side-scrolling game, $STYLE, centered, isolated on a flat pure white background, no ground shadow, no text, no border"
gen(){ [ -f "$OUT/$1.png" ] && return; (cd ~/douyin-vi && . .venv/bin/activate && python gen_image.py "$2" "$OUT/$1.png"); ls -la "$OUT/$1.png" 2>/dev/null; }
gen bg_vuon "$BG. Back garden at night in the rain: two old bamboo clumps at left forming a gate, a wet dirt path, three empty grass plots side by side in the center each marked by a small plain stone post, no graves, wooden house wall at far right"
gen bg_kho "$BG. Small new wooden tool shed at night: plank walls, a few farm tools hanging, sacks of rice, a small carved wooden tool chest on the floor right of center, door on the left"
gen sau_crouch "Thin Vietnamese master carpenter around 35 in 1946, short black hair under a dark cloth headwrap, worn dark brown ao ba ba shirt, rolled-up black trousers, bare feet, crouching down on one knee and reaching to the ground with one hand, exact side profile facing right, $SP"
gen npc_khai "Wealthy Vietnamese landowner aged 30 in 1946, black turban, long dark silk ao dai, white trousers, hands behind his back, cold proud posture, standing in side view facing right, $SP"
gen npc_lanh "Gentle Vietnamese woman aged 26 in 1946, velvet headband, dark ao ba ba, black trousers, one hand shielding a small oil lamp, standing in side view facing right, $SP"
gen npc_hanh "Vietnamese village woman aged 29 in 1946, long black hair tied low, plain brown ao ba ba, sitting on a low wooden stool with her smiling three year old son standing beside her, side view facing right, $SP"
echo DONE2
