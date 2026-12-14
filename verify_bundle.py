from pathlib import Path
import hashlib,json,sys
root=Path(__file__).resolve().parent
files=json.loads((root/'MANIFEST.json').read_text(encoding='utf-8'))['files']
errors=[]
for f in files:
 p=root/f['path']
 if not p.is_file() or p.stat().st_size!=f['size'] or hashlib.sha256(p.read_bytes()).hexdigest()!=f['sha256']: errors.append(f['path'])
print(f'Verified {len(files)} packaged files; failures: {len(errors)}')
for e in errors: print(e)
sys.exit(bool(errors))
