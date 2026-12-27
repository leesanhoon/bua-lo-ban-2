#!/bin/bash
# Đợt tranh 5: ba đoạn kết chơi được. Bỏ qua file đã có. Vẽ lần lượt (trình vẽ không chạy song song được).
OUT=~/projects/bua-lo-ban-2/design/raw
SC="hand-painted digital illustration, wide 16:9 cinematic scene, muted desaturated colors, dark teal shadows and warm sepia highlights, fine painterly detail, melancholic Vietnamese folk ghost story mood, no text, no watermark, no border"
PO="old black and white studio portrait photograph from Vietnam, slightly faded sepia, head and shoulders, facing the camera, plain grey studio backdrop, soft light, film grain, no text, no border, no frame"
gen(){ [ -f "$OUT/$1.png" ] && return; (cd ~/douyin-vi && . .venv/bin/activate && python gen_image.py "$2" "$OUT/$1.png"); ls -la "$OUT/$1.png" 2>/dev/null; }
gen fin_xuong "A small wooden sampan drifting away on a wide misty river at dawn, seen from behind and far away: a Vietnamese carpenter in brown clothes and a headscarf standing at the stern with a pole, a woman with a low bun and a small boy sitting close together in the boat, pale golden light through fog, bamboo on the banks, an empty wooden pier in the foreground, $SC"
gen fin_hien "The porch of a small humble thatched wooden house in the Mekong delta at night, an oil lamp glowing on the wooden floor, one small hand-carved wooden buffalo toy standing on the porch step beside it, a few tiny bare child footprints in the grey ash dust on the step, dark garden and stars beyond, nobody in the scene, $SC"
gen fin_tam "A Vietnamese man aged 33 in 1974, short black hair, thin tired face, white shirt with collar, $PO"
gen fin_lanhgia "A Vietnamese woman aged 65, grey hair in a low bun, dark traditional ba ba shirt, gentle sad eyes, $PO"
gen fin_khai "A Vietnamese landowner aged 33 in 1949, black turban khan dong, dark ao dai, thin moustache, stern face, $PO"
gen fin_minh "A Vietnamese man aged 33 in 1998, short black hair, pale collared shirt, worried eyes, $PO"
echo DONE5
