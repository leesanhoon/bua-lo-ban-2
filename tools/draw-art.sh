#!/bin/bash
# Tranh phần 2 (Gemini web, dùng chung khoá với job video). Bỏ qua file đã có.
OUT=~/projects/bua-lo-ban-2/design/raw
mkdir -p "$OUT"
STYLE="hand-painted digital illustration, muted desaturated colors, dark teal shadows and warm sepia highlights, fine painterly detail, eerie quiet atmosphere"
BG="2D horror adventure game background, wide 16:9 landscape, straight-on side view like a theater stage cross-section, camera at eye level, flat horizontal floor occupying the bottom 15 percent of the image, $STYLE, rural central Vietnam in 1946, no people, no characters, no text, no letters, no watermark, no UI"
SP="$STYLE, centered, isolated on a flat pure white background, no ground shadow, no text, no border"
SAU="a thin Vietnamese master carpenter around 35 years old in 1946, gaunt tired face, short black hair under a dark cloth headwrap, worn dark brown ao ba ba peasant shirt, rolled-up black trousers, bare feet"
END="wide 16:9 cinematic horror game ending illustration, $STYLE, rural Vietnam 1946, no text, no letters, no watermark, no UI"
gen(){ [ -f "$OUT/$1.png" ] && return; (cd ~/douyin-vi && . .venv/bin/activate && python gen_image.py "$2" "$OUT/$1.png"); ls -la "$OUT/$1.png" 2>/dev/null; }

gen sau "Full body character sprite for a 2D side-scrolling horror adventure game: $SAU, holding an old brass oil lamp with glass chimney in his right hand at waist height, standing in exact side profile view facing right, legs slightly apart in a small step so both legs are clearly separated, $SP"
gen por_sau "Head and shoulders portrait of $SAU, three-quarter view facing right, lit from below-right by warm oil lamp light, the rest in deep shadow, $SP"
gen por_khai "Head and shoulders portrait of a wealthy Vietnamese landowner aged 30 in 1946, neat black turban, dark silk ao dai, cold suspicious eyes, three-quarter view facing left, dim lamp light, $SP"
gen por_lanh "Head and shoulders portrait of a gentle Vietnamese woman aged 26 in 1946, hair wrapped in a velvet headband, simple dark ao ba ba, worried sad eyes, three-quarter view facing left, dim lamp light, $SP"
gen por_hanh "Head and shoulders portrait of a Vietnamese village woman aged 28 in 1946, long loose black hair, plain brown ao ba ba, warm tired smile, three-quarter view facing left, soft light, $SP"
gen bg_san "$BG. Late afternoon courtyard in front of a brand new traditional Vietnamese wooden house (nha ruong, Hue style), fresh pale timber, clean clay tile roof, carved front doors, leftover planks and wood shavings, an old stone well at right"
gen bg_san_mua "$BG. Courtyard in front of a traditional Vietnamese wooden house (nha ruong) at night in heavy rain, muddy ground with puddles, carved wooden doors closed, faint lamp glow behind a shutter, an old stone well at right"
gen bg_nhasau "$BG. Interior of a poor carpenter's thatched cottage at dusk: bamboo bed with a small child's blanket, clay stove, wooden toys, workbench with planes and chisels, warm lamp light, open door at right"
gen bg_xommoc "$BG. A burned down riverside carpenters hamlet at grey dawn: charred posts, collapsed thatched huts, ash, thin smoke, a scorched wooden toy on the ground, empty and silent"
gen bg_giantho "$BG. Main hall of a newly built Vietnamese wooden house at night: clean polished columns, ancestor altar in the center with incense bowl and two candles, carved panels, high wooden threshold, door on the left and door on the right"
gen bg_bep "$BG. Kitchen of a newly built Vietnamese rural house at night: clay wood-fire stove with three stones and ash, firewood, large rice jar, bamboo ladder to an attic hatch, small window with rain outside, door on the right"
gen bg_buong "$BG. Bedroom of a Vietnamese wooden house at night in 1946: carved wooden bed with white mosquito net, two pillows, small child's cot beside it, wooden chest, barred window with rain, door on the left"
gen bg_gac "$BG. Clean new wooden attic under a Vietnamese tiled roof at night: massive roof beams, one central column, rain light through gaps in the tiles, spare planks, square floor hatch at left"
gen bg_ben "$BG. River landing at night in heavy rain: wooden jetty reaching left into black water, a small sampan tied to a post, bamboo, muddy bank with footprints"
gen end_du "$END. An empty jetty in the rain at dawn, muddy footprints leading to its end and stopping, black water, a wooden house on the far hill with one dark window"
gen end_buong "$END. Seen from behind, a thin carpenter walking away alone on a dike road at grey dawn carrying a cloth bundle, smoke of a burned hamlet far behind him"
gen end_khac "$END. Close view of a wooden carpenter ruler hanging on a smoky kitchen wall lit by one dying oil lamp, fresh wood shavings on the floor below, rain at the window, sorrowful"
gen cover "Dark horror game key art, wide 16:9: a thin Vietnamese carpenter in 1946 seen from behind holding a wooden ruler, standing in heavy rain before a new traditional wooden house at night, one window lit, distant orange fire glow on the horizon, painterly, muted colors with deep red accents, left third calm and dark for a title, no text, no letters"
echo DONE
