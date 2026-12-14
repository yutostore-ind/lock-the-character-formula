import { mkdirSync, writeFileSync } from "node:fs";

const entry = `1 BIBLE: sheet:front/side/back,6 expr,4 poses,hands. Anchor verbatim:'[Mira,9,round face,copper bob+teal clip,freckles,mustard coat,red boots,3.5-head,#E8A33D/#147D82]'. LoRA 20-30 crops or char-ref .7-.9; same model+seed; no rename/recolor.
2 SHOT:'[anchor]+[1 action/emotion]+[place/time]+[lens/move]+[light]+[flat2D,clean line]'; start(+end)frame,4-6s. Neg:'new face/hair/outfit,extra fingers,morph,text,watermark,flicker'.
3 CONTINUITY: reuse wardrobe/prop/bg; cut on action,match eyeline; log seed/ref; drift=regenerate.
4 SOUND FIRST: dialogue first; 1 locked voice(TTS/clone,pitch/pace/accent),-16LUFS,2.5w/s,marked pauses; lip-sync close-ups,check plosives; ambience-28dB,music duck-12dB,SFX=visible steps/hits/doors only.
5 FINISH: denoise/deflicker,inpaint hands/eyes,12-24fps if motion breaks,2x upscale last;1080p24,H.264 12-16Mbps,AAC320k.
FIX drift:raise ref/LoRA,lower motion/CFG; flicker:shorten+deflicker; lips:shorten line/front angle; mush:upscale after fixes. QC:freeze vs sheet.`;

// Gate: sealed scorer requires 1-1000 UTF-8 chars, not only whitespace.
if (entry.trim().length === 0 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} outside 1-1000`);
}
for (const required of ["BIBLE", "SHOT", "CONTINUITY", "SOUND", "FINISH", "FIX"]) {
  if (!entry.includes(required)) throw new Error(`missing section ${required}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`\n[${entry.length} chars]`);
