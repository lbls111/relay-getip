const fs=require('fs'),https=require('https'),{spawn,execSync}=require('child_process');
const PORT=process.env.PORT||8080,UUID=process.env.UUID,WSPATH=process.env.WSPATH||'/ws';
const cfg={log:{loglevel:'warning'},inbounds:[{port:+PORT,listen:'0.0.0.0',protocol:'vless',settings:{clients:[{id:UUID}],decryption:'none'},streamSettings:{network:'ws',wsSettings:{path:WSPATH}}}],outbounds:[{protocol:'wireguard',tag:'wg',settings:{secretKey:process.env.WG_SECRET,address:[process.env.WG_ADDR],peers:[{publicKey:process.env.WG_PEER,endpoint:process.env.WG_ENDPOINT,keepAlive:15}],mtu:1280}},{protocol:'freedom',tag:'direct'}],routing:{rules:[{type:'field',inboundTag:['inbound'],outboundTag:'wg'}]}};
cfg.inbounds[0].tag='inbound';
fs.writeFileSync('/tmp/config.json',JSON.stringify(cfg));
function dl(u,f){return new Promise((res,rej)=>{https.get(u,r=>{if(r.statusCode>=300&&r.statusCode<400)return dl(r.headers.location,f).then(res,rej);const w=fs.createWriteStream(f);r.pipe(w);w.on('finish',()=>w.close(res));}).on('error',rej);});}
(async()=>{if(!fs.existsSync('/tmp/xray')){await dl('https://github.com/XTLS/Xray-core/releases/download/v26.12.22/Xray-linux-64.zip','/tmp/x.zip');execSync('cd /tmp && unzip -o x.zip xray >/dev/null && chmod +x xray');}
const p=spawn('/tmp/xray',['run','-c','/tmp/config.json'],{stdio:'inherit'});p.on('exit',c=>process.exit(c||1));})();
