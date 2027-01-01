#!/usr/bin/env python3
"""省界 -> 圆润的卡通轮廓。输入: ph-gov-map/data/geo.js（faeldon/philippines-json-maps, MIT）；邻国海岸: ph-ferry-map/geo.js（Natural Earth, 公有领域）
用法: python3 tools/build_geo.py <gov geo.js> <ferry geo.js> <gov zh.py>"""
import json,sys,math,os,re
t=open(sys.argv[1]).read(); G=json.loads(t[t.index('(')+1:t.rindex(')')]); q=G['q']; A=[]
for s in G['arcs']:
    x=y=0;o=[]
    for i in range(0,len(s),2): x+=s[i];y+=s[i+1]; o.append((x/q,y/q))
    A.append(o)
def dp(r,tol):
    if len(r)<3: return r
    keep={0,len(r)-1};st=[(0,len(r)-1)]
    if r[0]==r[-1]:
        m=max(range(len(r)),key=lambda i:(r[i][0]-r[0][0])**2+(r[i][1]-r[0][1])**2);keep.add(m);st=[(0,m),(m,len(r)-1)]
    while st:
        a,b=st.pop();(x1,y1),(x2,y2)=r[a],r[b];L=math.hypot(x2-x1,y2-y1) or 1e-9;bd=bi=0
        for i in range(a+1,b):
            d=abs((x2-x1)*(y1-r[i][1])-(x1-r[i][0])*(y2-y1))/L
            if d>bd: bd,bi=d,i
        if bd>tol: keep.add(bi);st+=[(a,bi),(bi,b)]
    return [r[i] for i in sorted(keep)]
area=lambda r:abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(r,r[1:])))/2
def chaikin(r,n=1):
    for _ in range(n):
        o=[]
        for a,b in zip(r,r[1:]): o+=[(a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75)]
        r=o+[o[0]]
    return r
Z=dict(x.split('=') for x in re.search(r'PROV=dict\(.*?"""(.*?)"""',open(sys.argv[3],encoding='utf8').read(),re.S).group(1).split('|'))
P=[];n=0
for k,v in G['prov'].items():
    ps=[]
    for poly in v['a']:
        r=[]
        for i in poly[0]:
            a=A[i] if i>=0 else A[~i][::-1]; r+=a if not r else a[1:]
        ar=area(r)
        if ar<4e-5: continue
        s=dp(r,.006 if ar>.02 else .0025)
        if len(s)<5: continue
        s=chaikin(s); f=[]
        for x,y in s:
            p=[round(x,3),round(y,3)]
            if not f or f[-1]!=p: f.append(p)
        ps.append([c for p in f for c in p]);n+=len(f)
    nm=v.get('n','').split(',')[0]; ncr=k.startswith('13'); P.append({'id':k,'n':'Metro Manila' if ncr else nm,'z':'大马尼拉' if ncr else Z.get(nm,nm),'p':ps})
t=open(sys.argv[2]).read();F=json.loads(t[t.index('{'):t.rindex('}')+1])
s='window.LASA_GEO='+json.dumps({'prov':P,'near':F['near']},separators=(',',':'),ensure_ascii=False)+';\n'
open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'geo.js'),'w').write(s);print(len(P),n,len(s)//1024,'KB')
