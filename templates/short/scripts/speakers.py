# energy islands + MFCC-centroid timbre test (no guessing who speaks)
import json,subprocess,numpy as np
from scipy.fft import dct
SR=16000
x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","voz.mp3","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
n=len(x)//160-3
fr=np.stack([x[i*160:i*160+400]*np.hanning(400) for i in range(n)]);P=np.abs(np.fft.rfft(fr,512))**2
db=10*np.log10((fr**2).mean(1)+1e-12)
mel=lambda f:2595*np.log10(1+f/700);pts=700*(10**(np.linspace(mel(80),mel(7600),28)/2595)-1);b=pts/SR*512
F=np.array([[max(0,min((k-b[m])/(b[m+1]-b[m]),(b[m+2]-k)/(b[m+2]-b[m+1]))) for k in range(257)] for m in range(26)])
M=dct(np.log(P@F.T+1e-10),norm="ortho")[:,1:14]
W=json.load(open("words.json",encoding="utf8"))
T={}
for w in W:T.setdefault(w["turn"],[w["speaker"],w["s"],w["e"]])[2]=w["e"]
g=lambda a,b:(lambda m:m[db[int(a*100):int(b*100)]>-38])(M[int(a*100):int(b*100)])
sd=M[db>-38].std(0)
def test(a,b,skip=None):
    c={s:np.mean([g(v[1],v[2]).mean(0) for k,v in T.items() if v[0]==s and k!=skip] or [g(T[skip][1],T[skip][2]).mean(0)+9],0) for s in("alan","emily","amiga")}
    m=g(a,b).mean(0);return {s:round(float(np.linalg.norm((m-c[s])/sd)),2) for s in c}
for k,v in T.items():
    d=test(v[1],v[2],k);print(k,v[0],d,"OK" if min(d,key=d.get)==v[0] else "<<<< CHECK")
