import json, os
from pathlib import Path
ROOT=Path('.')
projects=[]
for folder in sorted((ROOT/'Projects').iterdir(), key=lambda p:p.name.lower()):
    if not folder.is_dir() or folder.name.startswith('.'): continue
    meta={}
    mf=folder/'project.json'
    if mf.exists():
        try: meta=json.loads(mf.read_text(encoding='utf-8'))
        except Exception: meta={}
    title=meta.get('title',folder.name)
    description=meta.get('description','Project files and materials.')
    category=meta.get('category','Academic Project')
    skills=meta.get('skills',[])
    files=[]
    for f in sorted(folder.rglob('*')):
        if f.is_file() and f.name not in ('project.json','.gitkeep'):
            rel=f.as_posix()
            label=f.name
            ext=f.suffix.lower()
            if ext=='.pdf': label='View '+f.stem
            elif ext in ('.xlsx','.xls','.csv'): label='Download '+f.name
            elif ext in ('.pptx','.ppt'): label='Download '+f.name
            elif ext in ('.png','.jpg','.jpeg','.webp'): label='View '+f.name
            files.append({'label':label,'url':rel})
    projects.append({'title':title,'description':description,'category':category,'skills':skills,'files':files})
certificates=[]
certdir=ROOT/'Certificates'
for f in sorted(certdir.rglob('*')):
    if f.is_file() and f.name!='.gitkeep':
        certificates.append({'name':f.name,'url':f.as_posix()})
(ROOT/'projects.json').write_text(json.dumps({'projects':projects,'certificates':certificates},indent=2),encoding='utf-8')
print(f'Found {len(projects)} projects and {len(certificates)} certificates')
