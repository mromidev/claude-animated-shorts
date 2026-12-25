import json,sys
from faster_whisper import WhisperModel
m=WhisperModel("small",device="cpu",compute_type="int8")
for lang,out in (("en","words_en.json"),("es","words_raw.json")):
    segs,_=m.transcribe("voz.mp3",language=lang,word_timestamps=True,condition_on_previous_text=False)
    w=[{"w":x.word.strip(),"s":round(x.start,2),"e":round(x.end,2)} for s in segs for x in s.words]
    json.dump(w,open(out,"w",encoding="utf8"),ensure_ascii=False)
    print(lang); print(" ".join(f"{x['w']}[{x['s']}-{x['e']}]" for x in w),flush=True)
