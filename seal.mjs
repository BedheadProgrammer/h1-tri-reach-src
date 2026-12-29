// own test project: values are readable only with the key on our own machine
import { publicEncrypt, randomBytes, createCipheriv } from 'node:crypto';
const PUB = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEApHjwWrsPVCBE/DK73PTf
SafvxbZ2SHq2XW/4eY5Fi8HnYdJzNNlRiarxtsTMD0LUrokoY+m3gKm8mLg1W5bH
rs7XQugeyYbRi4aFWIAHc4p+Hy3WzZeBJADEBHhLrM3lqJupnYaF8XsIEhtQBoYD
D0oJqi3zLC++P88BiLaRM+XRvXf/wkb8IZaVZC7bw+LFByczqZus9NNvlzTKCHET
j3mpmjjOVCFfJzdrBo1Vev07p0/9PE54Mi9GozzW8CkXdSu6uPT6qLVsf0j9Qcjd
ytDeNOJQSFHBiStFREv1KitxsCfyN9Z3g0AFtFovcdGmCb1eCF/wGX3Zz6ebkKNJ
TQIDAQAB
-----END PUBLIC KEY-----`;
export const seal = (o) => { const k = randomBytes(32), iv = randomBytes(12), c = createCipheriv('aes-256-gcm', k, iv), d = Buffer.concat([c.update(JSON.stringify(o)), c.final()]); return JSON.stringify({ k: publicEncrypt(PUB, k).toString('base64'), iv: iv.toString('base64'), t: c.getAuthTag().toString('base64'), d: d.toString('base64') }); };
