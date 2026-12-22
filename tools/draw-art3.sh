#!/bin/bash
# Đợt tranh 3: hình 5 món đồ trong túi. Bỏ qua file đã có.
OUT=~/projects/bua-lo-ban-2/design/raw
SP="single game inventory item, hand-painted digital illustration, muted colors, warm sepia highlights, fine painterly detail, centered, isolated on a flat pure white background, no ground shadow, no text, no border, no hands"
gen(){ [ -f "$OUT/$1.png" ] && return; (cd ~/douyin-vi && . .venv/bin/activate && python gen_image.py "$2" "$OUT/$1.png"); ls -la "$OUT/$1.png" 2>/dev/null; }
gen i_goigao "A small bundle of rice wrapped in brown cloth and tied with straw string, a few rice grains visible, $SP"
gen i_trau "A small hand-carved wooden toy water buffalo, pale fresh wood, simple folk carving, side view, $SP"
gen i_trauchay "A small hand-carved wooden toy water buffalo, one side scorched black by fire, simple folk carving, side view, $SP"
gen i_gochay "A short broken piece of charred wooden house post, burnt black at one end, brown wood grain at the other, $SP"
gen i_tre "A short cut section of thick green-brown bamboo, slightly scorched, diagonal, $SP"
echo DONE3
