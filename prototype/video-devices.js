/* Video-device UI and local interaction model. Native transports belong in the app's service layer. */
paths.video='<rect x="2" y="5" width="14" height="14" rx="3"/><path d="m16 10 6-4v12l-6-4z"/>';
paths.wifi='<path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8 16a5 5 0 0 1 8 0"/><circle cx="12" cy="20" r="1"/>';
paths.usb='<path d="M12 22V3m0 0-3 4m3-4 3 4M12 16l-6-4V8m6 11 6-5v-4"/><circle cx="6" cy="6" r="2"/><path d="M16 6h4v4h-4z"/>';
screenInfo['video-devices']=['Video devices','video','Video when you need it.','Connect a USB-C camera or DJI Osmo Nano over Wi-Fi, review the camera preview, and choose how streaming responds to an alarm.'];
screenInfo['video-detail']=['Video device','video','Camera and alarm settings.','A clear preview, an Osmo trigger option, and timed or continuous alarm streaming. Device integration is kept within the Orbis app.',false];
screenInfo['video-add']=['Add video device','plus','Choose a connection.','USB-C and Wi-Fi setup follow the same short, focused connection pattern.',false];
screenInfo['video-usb']=['Connect via USB-C','usb','A direct camera connection.','Connect a compatible USB-C camera with a data cable, then select the detected device.',false];
screenInfo['video-wifi']=['Connect Osmo Nano','wifi','Connect inside Orbis.','Keep the camera nearby, enable Wi-Fi and Bluetooth, then choose the camera. No separate app is opened.',false];

const bodycamPreviewAsset='assets/body-worn-preview.png';
const videoState={
 devices:[{id:'osmo-nano',type:'wifi',name:'DJI Osmo Nano',connected:true,trigger:false,onAlarm:true,mode:'timed',minutes:5}],
 selected:'osmo-nano',durationDraft:null,
 stream:{active:false,deviceId:null,startedAt:0,endsAt:null}
};
function selectedVideoDevice(){return videoState.devices.find(d=>d.id===videoState.selected)||videoState.devices[0]}
function durationLabel(device){return device.mode==='continuous'?'Continuous':`${device.minutes} ${device.minutes===1?'minute':'minutes'}`}
function videoAction(action,label,style='primary'){return `<button class="${style}" data-video-action="${action}">${label}</button>`}
function videoSwitch(label,key,device){return `<div class="row switch-row"><span class="label">${label}</span><button class="switch" role="switch" aria-label="${label}" aria-checked="${device[key]}" data-video-action="toggle-${key}"></button></div>`}
function videoDeviceHeader(device){return `<div class="group video-device-header">${icon('video')}<div><h2>${escapeText(device.name)}</h2><p class="connected">${device.connected?'<span class="dot"></span>':''}${device.connected?'Connected':'Disconnected'} · ${device.type==='wifi'?'Wi-Fi':'USB-C'}</p></div></div>`}
function videoPlayer(){return `<div class="video-preview"><img src="${bodycamPreviewAsset}" alt="Body-worn camera view looking ahead through a warehouse corridor"><span class="video-preview-label">Preview</span></div>`}
function videoStep(number,text){return `<div class="row video-step"><span class="step-number">${number}</span><span>${text}</span></div>`}

screens['video-devices']=()=>`<div class="pad">${back('settings','Settings')}<h1 class="screen-title">Video devices</h1><p class="subcopy">Manage your camera and alarm streaming.</p><div class="group video-device-list">${videoState.devices.map(d=>`<button class="row video-list-row" data-video-device="${d.id}">${icon('video')}<span class="label"><strong>${escapeText(d.name)}</strong><small>${d.connected?'Connected':'Disconnected'} · ${d.type==='wifi'?'Wi-Fi':'USB-C'}</small></span>${icon('chevron','chevron')}</button>`).join('')}</div><div class="video-add-action">${videoAction('open-add',icon('plus')+'Add video device')}</div><p class="footer-copy">Only one video device can be added. Adding another will replace your existing device.</p></div>`;

screens['video-detail']=()=>{
 const d=selectedVideoDevice();if(!d)return screens['video-devices']();
 return `<div class="pad video-detail">${back('video-devices','Video devices')}<h1 class="screen-title">Video device</h1>${videoDeviceHeader(d)}${d.connected?`<h3 class="video-section-title">Camera preview</h3>${videoPlayer()}<div class="group video-options">${d.type==='wifi'?videoSwitch('Trigger red alert from Osmo','trigger',d):''}${videoSwitch('Stream on alarm','onAlarm',d)}</div><div class="group video-duration-group"><button class="row" data-video-action="duration" ${!d.onAlarm?'disabled':''}><span class="label">Stream duration</span><span class="value">${durationLabel(d)}</span>${icon('chevron','chevron')}</button></div><p class="footer-copy">${d.onAlarm?'Start streaming when a red alert is raised.':'Turn on Stream on alarm to start video automatically.'}</p><button class="video-disconnect" data-video-action="disconnect">Disconnect device</button>`:`<div class="empty-state video-disconnected">${icon(d.type==='wifi'?'wifi':'usb')}<h2>Camera disconnected</h2><p>Reconnect your camera to view the feed and manage alarm settings.</p></div>${videoAction('reconnect','Reconnect camera')}`}</div>`;
};

screens['video-add']=()=>`<div class="pad">${back('video-devices','Cancel')}<h1 class="screen-title">Add video device</h1><p class="subcopy">Choose how to connect your camera.</p>${videoState.devices.length?'<div class="notice"><strong>This will replace your existing video device.</strong><br>You can have only one video device.</div>':''}<div class="group video-connection-options"><button class="row" data-go="video-usb">${icon('usb')}<span class="label"><strong>USB-C camera</strong><small>Connect with a USB-C cable</small></span>${icon('chevron','chevron')}</button><button class="row" data-go="video-wifi">${icon('wifi')}<span class="label"><strong>DJI Osmo Nano</strong><small>Connect over Wi-Fi</small></span>${icon('chevron','chevron')}</button></div><p class="footer-copy">Keep your camera close to your iPhone.</p></div>`;

screens['video-usb']=()=>`<div class="pad">${back('video-add','Add device')}<h1 class="screen-title">Connect via USB-C</h1><div class="video-setup-symbol">${icon('usb')}</div><p class="video-setup-intro">Connect your camera to your iPhone.</p><div class="group">${videoStep(1,'Connect a compatible camera using a USB-C data cable.')}${videoStep(2,'Turn on the camera and select its video mode, if required.')}${videoStep(3,'Choose your camera to connect.')}</div></div><div class="bottom-actions">${videoAction('find-usb','Find camera')}<button class="video-cancel" data-go="video-devices">Cancel</button></div>`;

screens['video-wifi']=()=>`<div class="pad">${back('video-add','Add device')}<h1 class="screen-title">Connect Osmo Nano</h1><div class="video-setup-symbol">${icon('wifi')}</div><p class="video-setup-intro">Keep your camera nearby.</p><div class="group">${videoStep(1,'Turn on your Osmo Nano.')}${videoStep(2,'Enable Wi-Fi and Bluetooth on your iPhone.')}${videoStep(3,'Choose your camera to connect.')}</div></div><div class="bottom-actions">${videoAction('find-wifi','Find Osmo Nano')}<button class="video-cancel" data-go="video-devices">Cancel</button></div>`;

function showFoundCamera(type){
 const name=type==='wifi'?'DJI Osmo Nano':'USB-C camera';
 const current=videoState.devices[0],replacing=current&&current.type!==type;
 sheet('Camera found',`<p>${replacing?'Connecting this camera will replace '+escapeText(current.name)+'.':'Choose your camera to finish connecting.'}</p><div class="group video-device-header">${icon('video')}<div><h2>${name}</h2><p class="muted">${type==='wifi'?'Wi-Fi':'USB-C'} · Ready to connect</p></div></div>`,videoAction('connect-'+type,replacing?'Replace video device':'Connect camera'));
}
function connectVideoDevice(type){
 const id=type==='wifi'?'osmo-nano':'usb-camera';let device=videoState.devices.find(d=>d.id===id);
 if(!device)device={id,type,name:type==='wifi'?'DJI Osmo Nano':'USB-C camera',connected:true,trigger:false,onAlarm:true,mode:'timed',minutes:5};
 device.connected=true;videoState.devices=[device];videoState.selected=id;videoState.stream={active:false,deviceId:null,startedAt:0,endsAt:null};navigate('video-detail');toast('Camera connected.');
}
function showStreamDuration(){
 const device=selectedVideoDevice();if(!device)return;
 videoState.durationDraft={mode:device.mode,minutes:device.minutes};
 sheet('Stream duration',`<div class="duration-modes" role="group" aria-label="Stream mode"><button data-video-mode="timed" aria-pressed="${device.mode==='timed'}">Timed</button><button data-video-mode="continuous" aria-pressed="${device.mode==='continuous'}">Continuous</button></div><div class="duration-time"><label for="video-minutes">Minutes</label><div class="duration-stepper"><input id="video-minutes" aria-label="Stream minutes" type="number" min="1" max="120" step="1" inputmode="numeric" value="${device.minutes}"><button data-video-action="duration-minus" aria-label="Reduce stream duration">−</button><button data-video-action="duration-plus" aria-label="Increase stream duration">+</button></div></div><p class="duration-explanation"></p><p class="duration-error" role="alert" hidden></p>`,videoAction('save-duration','Save'));
 updateDurationSheet();
}
function updateDurationSheet(){
 const draft=videoState.durationDraft;if(!draft)return;
 document.querySelectorAll('[data-video-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.videoMode===draft.mode)));
 const timed=draft.mode==='timed';document.querySelector('.duration-time').hidden=!timed;
 document.querySelector('.duration-explanation').textContent=timed?`Stream for up to ${draft.minutes||'…'} ${draft.minutes===1?'minute':'minutes'} after an alarm.`:'Stream until you stop it or cancel the alert.';
}
function saveStreamDuration(){
 const d=selectedVideoDevice(),draft=videoState.durationDraft;if(!d||!draft)return;
 const minutes=Number($('video-minutes').value);
 if(draft.mode==='timed'&&(!Number.isInteger(minutes)||minutes<1||minutes>120)){const error=document.querySelector('.duration-error');error.hidden=false;error.textContent='Enter a whole number from 1 to 120 minutes.';$('video-minutes').focus();return}
 d.mode=draft.mode;if(d.mode==='timed')d.minutes=minutes;
 if(videoState.stream.active&&videoState.stream.deviceId===d.id)videoState.stream.endsAt=d.mode==='continuous'?null:videoState.stream.startedAt+d.minutes*60000;
 videoState.durationDraft=null;hideSheet();render();toast('Stream duration saved.');
}

function startAlarmStream(){
 const device=selectedVideoDevice();videoState.stream={active:false,deviceId:null,startedAt:0,endsAt:null};
 if(!device?.connected||!device.onAlarm)return;
 const startedAt=Date.now();videoState.stream={active:true,deviceId:device.id,startedAt,endsAt:device.mode==='continuous'?null:startedAt+device.minutes*60000};
}
function stopAlarmStream(){videoState.stream.active=false}
function streamTimeText(){const stream=videoState.stream;if(!stream.active)return 'Stream stopped';if(!stream.endsAt)return 'Continuous';const remaining=Math.max(0,Math.ceil((stream.endsAt-Date.now())/1000));return `${Math.floor(remaining/60)}:${String(remaining%60).padStart(2,'0')} remaining`}
function videoAlertPanel(){
 const stream=videoState.stream;if(!stream.startedAt)return '';
 const device=videoState.devices.find(d=>d.id===stream.deviceId);
 return `<section class="group alarm-video-panel"><div class="alarm-video-state">${icon('video')}<div><h3>${stream.active?'Video streaming':'Video stream stopped'}</h3><p>${escapeText(device?.name||'Camera')} · <span data-stream-remaining>${streamTimeText()}</span></p></div></div>${stream.active?videoAction('stop-stream','Stop video stream','secondary'):''}</section>`;
}
function updateAlarmStream(){
 if(!videoState.stream.active)return;
 if(videoState.stream.endsAt&&Date.now()>=videoState.stream.endsAt){stopAlarmStream();if(state.screen==='sos')render();toast('Video stream ended.');return}
 const remaining=document.querySelector('[data-stream-remaining]');if(remaining)remaining.textContent=streamTimeText();
}
function resetVideoDevices(){videoState.devices=[{id:'osmo-nano',type:'wifi',name:'DJI Osmo Nano',connected:true,trigger:false,onAlarm:true,mode:'timed',minutes:5}];videoState.selected='osmo-nano';videoState.stream={active:false,deviceId:null,startedAt:0,endsAt:null}}

document.addEventListener('click',event=>{
 const selected=event.target.closest('[data-video-device]');if(selected){videoState.selected=selected.dataset.videoDevice;navigate('video-detail');return}
 const mode=event.target.closest('[data-video-mode]');if(mode){videoState.durationDraft.mode=mode.dataset.videoMode;const error=document.querySelector('.duration-error');if(error)error.hidden=true;updateDurationSheet();return}
 const button=event.target.closest('[data-video-action]');if(!button)return;
 const action=button.dataset.videoAction,device=selectedVideoDevice();
 switch(action){
 case 'open-add':navigate('video-add');break;
 case 'find-usb':showFoundCamera('usb');break;
 case 'find-wifi':showFoundCamera('wifi');break;
 case 'connect-usb':connectVideoDevice('usb');break;
 case 'connect-wifi':connectVideoDevice('wifi');break;
 case 'reconnect':navigate(device.type==='wifi'?'video-wifi':'video-usb');break;
 case 'toggle-trigger':device.trigger=!device.trigger;render();break;
 case 'toggle-onAlarm':device.onAlarm=!device.onAlarm;if(!device.onAlarm&&videoState.stream.deviceId===device.id)stopAlarmStream();render();break;
 case 'duration':showStreamDuration();break;
 case 'duration-minus':case 'duration-plus':videoState.durationDraft.minutes=Math.min(120,Math.max(1,(Number($('video-minutes').value)||1)+(action==='duration-plus'?1:-1)));$('video-minutes').value=videoState.durationDraft.minutes;updateDurationSheet();break;
 case 'save-duration':saveStreamDuration();break;
 case 'disconnect':sheet('Disconnect camera?','<p>Your camera will no longer be available for video streaming.</p>',videoAction('confirm-disconnect','Disconnect camera','danger'));break;
 case 'confirm-disconnect':device.connected=false;if(videoState.stream.deviceId===device.id)stopAlarmStream();hideSheet();render();break;
 case 'stop-stream':stopAlarmStream();render();toast('Video stream stopped.');break;
 }
});
document.addEventListener('input',event=>{if(event.target.id==='video-minutes'&&videoState.durationDraft){videoState.durationDraft.minutes=Number(event.target.value);const error=document.querySelector('.duration-error');if(error)error.hidden=true;updateDurationSheet()}});
setInterval(updateAlarmStream,1000);
render();
