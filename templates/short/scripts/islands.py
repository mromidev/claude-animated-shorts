# energy islands (speech bursts) between two times: python scripts/islands.py 17 66
import sys, subprocess, numpy as np
SR=16000; a,b=float(sys.argv[1]),float(sys.argv[2])
x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","voz.mp3","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
hop=SR//100; r=np.array([np.sqrt((x[i:i+hop*2]**2).mean()) for i in range(0,len(x)-hop*2,hop)]); db=20*np.log10(r+1e-9)
on=db>-36; out=[]; i=int(a*100)
while i<min(len(on),int(b*100)):
    if on[i]:
        j=i
        while j<len(on) and (on[j:j+8].any()): j+=1
        out.append((i/100,j/100)); i=j
    else: i+=1
print(len(out)); print(" ".join(f"{s:.2f}-{e:.2f}" for s,e in out))
