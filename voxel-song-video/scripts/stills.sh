#!/bin/bash
# usage (inside the project): bash stills.sh NAME 1.5,4,9.2 [tile width] [columns]  -> NAME.jpg contact sheet
set -e; n=$1; rm -rf "stills_$n"; npx --yes hyperframes snapshot --no-end --at "$2" -o "stills_$n" > "stills_$n.log" 2>&1 || { tail -5 "stills_$n.log"; exit 1; }
c=${4:-6}; k=$(ls stills_$n/frame*.png | wc -l); ffmpeg -v error -y -pattern_type glob -i "stills_$n/frame*.png" -vf "scale=${3:-300}:-2,tile=${c}x$(( (k+c-1)/c ))" -frames:v 1 -update 1 "$n.jpg"; echo "$n.jpg"
