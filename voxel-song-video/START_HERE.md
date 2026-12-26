# Minecraft Style Song Video: Shuru Se End Tak

Neeche ke steps ek ek karke karo. Har step mein ek prompt hai: use copy karo, Claude Code mein paste karo, aur kaam poora hone do. Phir agla step karo.

**Poora raasta:** skills install > videos download > videos decode > apna gaana do > main prompt > storyboard > changes > render > video tayyar

**Sirf phone hai?** Sabse neeche "Phone se kaise banayein (Muse app)" wala hissa dekho.

**Pehle se chahiye:** computer par Claude Code (desktop app) aur uska paid plan, aur lagbhag 5 GB khaali jagah. Ye Mac par test hua hai. Windows par Claude ko bata dena ki aap Windows par ho.

## Step 1: Skills aur plugins install karo

1. Is Drive folder se **voxel-song-video.zip** download karo.
2. Computer par ek naya folder banao, jaise "Song Video", aur zip usme rakh do.
3. Claude Code mein wahi folder kholo aur ye prompt daalo:

**Prompt 1: Skills install**

> Is folder mein voxel-song-video.zip hai. Ise kholo, iski SKILL.md padho, aur is skill ko mere Claude skills folder mein install karo.
>
> Phir video banane ke liye ye sab check karo, aur jo nahi hai wo install karo:
> 1. Node.js 22 ya naya
> 2. FFmpeg
> 3. Python 3.10 se 3.12
> 4. HyperFrames (npx hyperframes), video render karne ke liye
> 5. Demucs aur faster-whisper, gaane se awaaz alag karne aur har shabd ka time nikalne ke liye. Ye skill ki scripts/requirements.txt mein hain, inhe alag Python environment mein daalo.
>
> Aakhir mein skill ke sky template ki ek tasveer banakar dikhao, taaki pata chale ki sab chal raha hai. Abhi koi video mat banana.

Install hone mein thoda time lagega. Claude permission maange to padhkar allow karo. Tasveer dikh jaye to Claude Code ek baar band karke dobara kholo.

## Step 2: Dono reference videos download karo

Isi Drive folder mein do videos hain. Dono download karke apne "Song Video" folder mein rakh do:

- **Reference 1 - City.mp4**: rangeen metro city wali duniya
- **Reference 2 - Sky.mp4**: baadal, chaand aur taaron wali dreamy duniya

## Step 3: Claude ko videos do aur decode karwao

Skills install hone ke baad dono videos chat mein daalo (drag and drop) aur ye prompt do:

**Prompt 2: Video decode**

> Ye do reference videos hain. Inhe poora decode karo aur dhyan se samjho ki ye kaise bani hain. Frame nikalkar dekho aur mujhe aasaan bhasha mein batao:
> 1. Duniya, rang aur roshni kaisi hai
> 2. Kirdar kaise dikhte hain, aur unke chehre aur emotions kaise badalte hain
> 3. Gaane ki har line ke matlab ke hisaab se kya dikhaya gaya hai
> 4. Shabd kab aur kaise aate hain, aur kaise jaate hain
> 5. Camera kaise chalta hai aur scene kaise badalte hain
>
> Ise voxel-song-video skill ke saath milakar samjho. Jo seekha, use is folder mein STYLE.md mein likh lo, taaki meri video isi style mein bane.
>
> Abhi kuch banana mat, sirf decode karke samjho aur batao. Gaana main baad mein dunga.

Ab Claude ke paas skill bhi hai aur style ki samajh bhi.

## Step 4: Apna gaana aur lyrics do

- Gaane ki **mp3 file** chat mein daalo. 30 se 75 second ka hissa sabse achha rehta hai.
- Gaane ki **lyrics** likho, har line alag. Lyrics khud doge to shabd sahi aayenge. Nahi hain to Claude sunkar likh lega, par kuch shabd galat ho sakte hain.

Ye dono Step 5 wale prompt ke saath hi bhejna.

## Step 5: Main prompt do

[ ] wali jagah apni cheez likho.

**Prompt 3: Main prompt**

> Ab mere is gaane par waisi hi Minecraft style 3D lyric video banao. voxel-song-video skill aur STYLE.md use karo.
>
> Gaana: [mp3 file chat mein daalo]
>
> Lyrics:
> [yahan apni lyrics paste karo]
>
> Duniya: [jaise: baadal, chaand, taare aur pariyon wali dreamy duniya]
> Rang: [jaise: pink, purple aur cream, glowing]
> Ladka: [kapde aur style]
> Ladki: [kapde aur style]
> Text: [Hinglish / Hindi / English]
>
> Har line ka matlab socho aur use itne pyaare tareeke se dikhao ki dekhne wale ko feel aaye. Sirf shabd mat dikhao, uski feeling dikhao. Kirdaron ke chehre par emotion saaf dikhe: hasna, muskurana, rona, sharmana, roothna. Feeling wali line par chehre ka close-up do. Ek scene mein kam cheezein rakho. Shabd gaane ke saath bilkul time par aayein.
>
> Meri taraf se kuch lines ka idea:
> [line]: [is line par kya dikhna chahiye]
> [line]: [is line par kya dikhna chahiye]
>
> Video banane se pehle mujhe poora storyboard do: har scene ka number, time, line, tasveer aur idea. Mere haan bolne ke baad hi render karna.

**Apni line khud samjhao**

Aapko jo feel chahiye, wo apni bhasha mein bol sakte ho. Jitna achha samjhaoge, scene utna achha banega. Hamari videos se kuch example:

- "Beh gaya main": ladka baadal par leta hai aur roshni ki nadi mein behta ja raha hai.
- "Haan main sookha sa, saara samandar tu": ladka sookhe patthar par khada hai, ladki aati hai aur chaaron taraf gulabi samandar chamakta hai.
- "Kaati kitni thi raatein, nahi soya main": ladka chaand par akela baitha hai aur baadal ki bhedein gin raha hai.

Idea nahi aa raha to wo hissa hata do, Claude khud soch lega.

## Step 6: Storyboard dekho

Claude har scene ki tasveer ke saath storyboard dega. Ek ek scene dekho:

- Kya scene line ke matlab se milta hai?
- Kya chehra aur emotion saaf dikh raha hai?
- Kya koi shabd galat hai, ya kisi cheez ke peeche chhup raha hai?
- Kya rang aur kapde pasand aaye?

## Step 7: Changes bolo

Jo kami lage, seedha Hindi ya Hinglish mein bol do, scene number ke saath. Mic se bolkar bhi likh sakte ho.

**Prompt 4: Changes**

> Storyboard mein ye changes karo, baaki sab waisa hi rakho:
> Scene [number]: [kya badalna hai]
> Scene [number]: [kya badalna hai]
> Phir naya storyboard dikhao.

Aise bol sakte ho:

- "Scene 4 mein ladki ko thoda aur khush dikhao, aur close-up do."
- "Scene 7 ka background raat ka kar do, taare zyada rakho."
- "Text Hinglish mein kar do, Hindi nahi."
- "Scene 9 mein shabd saaf nahi dikh raha, rang badal do."

Jab tak storyboard pasand na aaye, changes karwate raho.

## Step 8: Render karwao

**Prompt 5: Render**

> Storyboard done hai, ab poori video render kar do. Har scene mein kirdar acting karein, sirf khade na rahein. Render ke baad check karo ki shabd time par hain, awaaz sahi hai aur kuch kata ya chhupa nahi hai. Phir final video do, aur WhatsApp ke liye ek chhoti copy bhi.

Isme thoda time lagega, computer band mat karna. Kaam poora hone par video aapke folder mein mil jayegi.

## Step 9: Video dekho aur post karo

Video ek baar poori awaaz ke saath dekho. Kuch theek karna ho to scene number bolkar dobara render karwa lo.

**Prompt 6: Caption (chaho to)**

> Is video ke liye Instagram caption likho: gaane ke matlab se juda ek pyaara sa sawaal, aur 5 hashtags.

**Dhyan rakho:** film ya label ke gaane par Instagram aur YouTube claim laga sakte hain ya awaaz band kar sakte hain.

## Kuch atak jaye to

- **Skill nahi mil rahi:** Claude Code dobara kholo aur bolo "voxel-song-video skill use karo".
- **Video safed ya khaali hai:** bolo "page ka console error dekho aur theek karo".
- **Shabd time par nahi hain:** bolo "scene 5 ka shabd 0.2 second pehle laao".
- **Video hamari jaisi same nahi bani:** ye normal hai, har baar thoda alag banta hai. Changes bolte raho, style wahi rahegi.

# Phone se kaise banayein (Muse app)

Computer nahi hai to phone par Muse app se bhi Minecraft style video ban sakti hai. Isme skills install nahi karni padti. Bas reference, gaana aur prompt dena hai.

**Pehle ye jaan lo:** Muse ek baar mein lagbhag 30 second tak ki clip banata hai. Shabdon ki spelling aur timing computer wale tareeke jitni pakki nahi hoti, isliye do teen baar try karna pad sakta hai. App ke button aur limit update ke saath badal sakte hain.

## Phone Step 1: Reference video daalo

1. Is Drive folder se **Reference 1 - City.mp4** ya **Reference 2 - Sky.mp4** phone mein download karo. Jo style pasand ho, wahi lo.
2. Muse app kholo aur nayi chat mein wo video attach karo.
3. Video lambi hone ki wajah se na chadhe, to phone ki gallery mein 10 se 15 second ka hissa kaatkar daalo. Phir bhi na ho to video ke 3 se 4 screenshot daal do.

## Phone Step 2: Video decode karwao

Reference ke saath ye prompt daalo, taaki Muse style samajh le:

**Phone Prompt 1: Video decode**

> Ye meri reference video hai. Ise dhyan se dekho aur iski poori style samjho: blocks wali Minecraft jaisi 3D duniya, rang, roshni aur glow, kirdar aur unke emotions, blocks se bante hue lyrics, camera ki movement aur scene badalne ka tareeka. Gaane ki har line ke matlab ke hisaab se kya dikhaya gaya hai, ye bhi samjho.
>
> Mujhe short mein batao ki tumne kya samjha. Abhi video mat banana. Agle message mein main apna gaana, lyrics aur prompt dunga, meri video isi style mein banana.

## Phone Step 3: Apna gaana aur lyrics daalo

Usi chat mein gaane ki file attach karo aur ye bhejo:

**Phone Prompt 2: Gaana aur lyrics**

> Ye mera gaana hai, video mein yahi gaana bajna chahiye. Iski lyrics ye hain:
> [yahan apni lyrics likho, har line alag]
>
> Har line ka matlab samjho aur socho ki us line par kirdar kya karenge aur unke chehre par kya feeling hogi. Lyrics ki spelling bilkul yahi rakhna. Abhi video mat banana, agle message mein main prompt de raha hoon.

## Phone Step 4: Main prompt daalo

Ab ye poora prompt copy karke daalo. Iske baad Muse Minecraft wali video bana dega.

**Phone Prompt 3: Minecraft video (main prompt)**

> Create a vertical 9:16 Minecraft-style voxel 3D animated music reel, 35-40 seconds, romantic Hindi song lyrics video.
>
> WORLD & THEME: A beautiful blocky voxel world like Minecraft with soft cinematic lighting — green terraced hills, pink cherry blossom trees, golden yellow trees, colorful flower fields, a small lake, blocky white clouds and a square sun in a bright blue sky. Dreamy, colorful, romantic atmosphere with falling pink petals and sparkle particles.
>
> CHARACTERS: Two cute Minecraft-style blocky characters — an Indian girl in a red saree with golden border, long braided hair with golden accessories, and an Indian boy with glasses wearing a blue vest over white kurta-pajama. They walk towards each other, hold hands, dance together and hug under a cherry blossom tree.
>
> TEXT / FONT STYLE: Big bold 3D Hindi Devanagari lyrics text made of glowing voxel blocks, appearing word by word in the sky and in the world, synced with the song. Text colors change per word — cream white with dark outline, glowing pink, cyan blue and golden yellow. Pixelated blocky font style, text pops with particle burst animation, sometimes reflected in water.
>
> CAMERA & ANIMATION: Smooth cinematic drone camera — starts with a wide aerial shot of the voxel valley, fast zoom-in to the characters, orbiting shots around the couple, low-angle shots through tall green grass, then transitions to a night scene with purple sky, glowing lights, a minecart roller-coaster ride through a crystal cave, and a colorful checkered dance floor with fireworks and confetti. Fast whip transitions, speed ramps and beat-synced cuts.
>
> COLORS: Vibrant pastel palette — pink, green, sky blue, golden yellow in day scenes; deep purple, magenta and neon cyan glow in night scenes. High saturation, soft glow, bloom effect.
>
> MOOD: Romantic, dreamy, emotional, like a Bollywood love song inside a Minecraft world.

**Negative prompt (video mein kya nahi chahiye)**

Alag box ho to usme daalo. Nahi ho to main prompt ke neeche "Avoid:" likhkar paste karo.

> realistic humans, photorealistic, blurry, dark, horror, scary, deformed characters, extra limbs, wrong Hindi spelling, English text, watermark, logo, low quality, dull colors

**Prompt ko apne hisaab se badlo**

- **Duniya:** WORLD & THEME mein apni jagah likho, jaise baadal aur chaand, ya city.
- **Kapde:** CHARACTERS mein ladka aur ladki ke kapde badlo.
- **Lyrics Hinglish mein chahiye:** "Hindi Devanagari" ki jagah "Hinglish (Roman letters)" likho, aur negative prompt se "English text" hata do.
- **Time:** 35-40 second na bane to use "30 seconds" kar do.

## Phone Step 5: Lambi video chahiye to

1. Gaane ko do hisson mein baanto, jaise pehli 4 line aur agli 4 line.
2. Dono hisson ki video alag banao. Doosri baar likho: "Same characters, same world aur same style rakho."
3. Dono clips ko CapCut ya kisi bhi video editor mein jodo, aur upar se poora gaana laga do.

## Phone Step 6: Changes bolo aur save karo

Kuch pasand na aaye to seedha bol do:

- "Ladki ka chehra aur khush dikhao, close-up do."
- "Lyrics ki spelling galat hai, sahi line ye hai: [line]"
- "Background raat ka kar do, taare aur chaand ke saath."

Pasand aa jaye to video save karo aur post kar do.
