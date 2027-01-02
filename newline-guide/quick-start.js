'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const icon = name => name==='MirrorScreen'||name==='CastScreen' ? '<svg class="icon" aria-hidden="true"><use href="#'+name+'"/></svg>' : '<svg class="icon" aria-hidden="true"><use href="newline-guide/assets/controls.svg#'+name+'"/></svg>';
const tile = (name,color='blue') => '<span class="tile '+color+'">'+icon(name)+'</span>';
const step = (content,visual='') => '<li><div>'+content+'</div>'+visual+'</li>';
const steps = (...items) => '<ol>'+items.join('')+'</ol>';
const note = msg => '<div class="note">'+icon('Info')+'<p>'+msg+'</p></div>';
const head = text => '<h3>'+text+'</h3>';
const link = (hash, label) => '<a href="#'+hash+'">'+label+'</a>';
const photo = (name,W,H,x,y,w,h) => {
  // Frame the same source at both scales without resampling the print or web assets.
  const src=name.includes('.')?name:name+'.jpg';
  return '<span class="crop" style="aspect-ratio:'+w+'/'+h+'"><img alt="" src="newline-guide/assets/'+src+'" width="'+W+'" height="'+H+'" style="width:'+100*W/w+'%;left:'+-100*x/w+'%;top:'+-100*y/h+'%"></span>';
};
const home = (...p)=>photo('annotate',1536,1187,...p);
const front = () => photo('front-buttons',958,320,382,149,178,26);
const face = () => '<span class="screen">'+home(296,421,944,387)+'</span>';
const buttons = '<span class="bezel-controls">'+front()+'</span>';
const inputs = (...bounds) => photo('front-inputs.webp',1536,2048,...bounds);
const ports = '<span class="bezel-ports">'+inputs(326,933,1030,174)+'</span>';
const bar = type => type==='white'?photo('whiteboard-tools',1320,625,71,375,1168,45):photo('annotation-tools',1030,675,35,524,948,33);
const highlight = ([x,y,w,h]) => '<span class="locator" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></span>';
const board = (type,marks) => {
  let screen = type==='white'?'<span class="screen blank"></span>':face();
  if(type==='white'||type==='mark')screen+='<span class="bottom-strip">'+bar(type)+'</span>';
  if(type==='shade')screen='<span class="screen"><img src="newline-guide/assets/quick-settings.png" alt=""></span>';
  return '<span class="board"><span class="glass">'+screen+'</span>'+ports+buttons+marks.map(highlight).join('')+'</span>';
};
const focusDetail=(content,mark)=>'<span class="focus-detail">'+content+highlight(mark)+'</span>';
const accountView=(src,mark)=>'<span class="account-view">'+photo(src,2048,1536,0,0,2048,1460)+highlight(mark)+'</span>';
const frontView = (name,indices)=>({
 label:name,where:'Bottom edge of the board',marks:[[50,96.6,23,11]],wide:true,
 detail:'<span class="keys">'+front()+indices.map(i=>'<span class="key-mark" style="left:'+([12.5,36.5,54.6,72.8,91.2][i])+'%"></span>').join('')+'</span>'
});
// Map points on the home screenshot to the centered picture inside the panel bezel.
const spot = (x,y,w=7.8,h=13.8) => [50+(x-768)*97.1/944,47.75+(y-614.5)*97.1*1.66/944,w,h];
const app = (label,where,x,y) => ({label,where,marks:[spot(x,y)],detail:home(x-42,y-39,84,87)});
const side = (label,y,screenY) => ({label,where:'Side toolbar',marks:[spot(1226,screenY,5.7,7.6)],detail:photo('toolbar-icons',79,483,21,y-28,58,56)});
// The overview and the zoomed view share one photo. All boxes use its original pixels.
const inputView = (label, crop, target, description) => {
 const frame = ([x,y,w,h]) => {
  const [left,top,right,bottom] = target;
  return focusDetail(inputs(x,y,w,h), [
    (left+right-2*x)*50/w,(top+bottom-2*y)*50/h,
    (right-left)*100/w,(bottom-top)*100/h
  ]);
 };
 return {label,where:'Lower left edge',marks:[[10.5,96.7,14,10]],wide:true,
  detail:frame(crop), row:'<div role="img" aria-label="'+description+'">'+frame([247,802,1170,470])+'</div>'};
};
const details = {
 shade:{label:'Power beside the gear',where:'Quick Settings',type:'shade',marks:[[45.45,78.9,7.2,12.6]],wide:true,detail:focusDetail(photo('quick-settings.png',912,504,319,393,124,61),[76,50,30,62])},
 arrow:{label:'Tap the down arrow',where:'Lock screen',whole:accountView('account-arrow.webp',[39.3,63.3,7.8,10]),wide:true,detail:focusDetail(photo('account-arrow.webp',2048,1536,375,846,511,153),[83.8,50,14.8,47])},
 teacher:{label:'Choose Teacher',where:'Account menu',whole:accountView('teacher-menu.webp',[30.3,45,21.6,7.2]),wide:true,detail:focusDetail(photo('teacher-menu.webp',2048,1536,388,375,490,462),[49,60.9,81,19])},
 power:frontView('Power',[0]),home:frontView('Home',[2]),brightness:frontView('Brightness',[3]),
 volume:frontView('Volume',[4]),sound:frontView('Brightness and volume',[3,4]),
 controls:frontView('Front buttons',[]),
 cast:app('Newline Cast','Bottom row on Home',872,745),
 drive:app('Drive','Top row of apps',1082,552),
 settings:app('Settings','Gear on the Home screen',1082,648),
 source:app('Source','Middle row of apps',977,648),
 tools:app('Classroom Tools','Yellow toolbox on Home',768,745),
 apps:{label:'Slides, Drive and Chrome',where:'Home screen',marks:[spot(1029,552,18.7),spot(872,648)],wide:true,detail:'<span class="app-list">'+[ [977,552,'Slides'],[1082,552,'Drive'],[872,648,'Chrome']].map(([x,y,label])=>'<span>'+home(x-23,y-23,46,46)+'<b>'+label+'</b></span>').join('')+'</span>'},
 circle:{label:'White circle',where:'Either edge of the screen',marks:[spot(309,691,6,10),spot(1226,683,6,10)],detail:home(296,673,34,36)},
 toolbar:{label:'Side toolbar',where:'Right edge shown',marks:[[96.9,59.3,6.8,39]],detail:photo('toolbar-icons',79,483,20,0,59,467)},
 whiteboard:side('Whiteboard',175,661),annotation:side('Annotation',123,638),quick:side('Quick Access',282,708),
 receiver:inputView('Use either USB 3.0 port',[654,889,468,283],[716,967,1058,1118],
  'The two blue rectangular USB 3.0 ports are between the HDMI cable and the oval USB-C port.'),
 hdmi:inputView('Touch 1 and HDMI',[230,819,536,421],[316,908,711,1170],
  'The square blue Touch 1 port is immediately left of the connected HDMI cable.'),
 usb:inputView('USB-C (Type-C)',[964,902,366,273],[1048,984,1240,1124],
  'The oval Type-C port is between the USB 3.0 ports and the round microphone jack.'),
 whitepens:{label:'Whiteboard tools',where:'Bottom of the whiteboard',type:'white',marks:[[48.5,90.5,90,9]],wide:true,detail:photo('whiteboard-tools',1320,625,338,369,431,59),key:'Pen, highlighter, AI pen, shape, lasso, fill, eraser and clear',full:photo('whiteboard-tools',1320,625,63,12,1185,523)},
 markpens:{label:'Annotation tools',where:'Bottom of the screen',type:'mark',marks:[[50,90.5,91,9]],wide:true,detail:photo('annotation-tools',1030,675,360,523,272,33),key:'Pen, highlighter, lasso, eraser, clear, undo and redo',full:photo('annotate',1536,1187,296,804,944,262)}
};
function pair(key) {
 const d=details[key];
 return '<span class="pair pair-'+key+'"><span class="whole">'+(d.whole||board(d.type,d.marks))+'<span>'+d.where+'</span></span><span class="closeup '+(d.wide?'wide':'')+'"><span class="detail-image">'+d.detail+'</span><span>'+d.label+'</span></span></span>';
}
function picture(key){
 const d=details[key];
 return '<figure><button class="diagram" data-picture="'+key+'" aria-label="Enlarge '+d.label+' ('+d.where+')">'+pair(key)+'<span class="zoom">'+icon('ZoomIn')+'</span></button>'+(d.key?'<figcaption>'+d.key+'. <button data-picture="'+key+'">See all tools</button></figcaption>':'')+'</figure>';
}
const pressHome = () => step('Press the <strong>Home</strong> button with the house symbol along the bottom of the board.',picture('home'));
const privacy = () => '<div class="privacy compact">'+icon('ShieldCheck')+'<div><p>When students are present, <strong>enter your PIN only on the physical keyboard.</strong> Keep your keystrokes out of view.</p><p>Anyone at the unlocked board can access your email and Google Drive while you’re signed in. '+link('lock','Lock the board')+' when you step away.</p></div></div>';
const selectTeacher=()=>step('On the lock screen, check the account name on the left. If it says <strong>Owner</strong> or <strong>Sub</strong>, tap the <strong>down arrow</strong> beside it.',picture('arrow'))+
 step('Choose <strong>Teacher</strong>. If Teacher is already selected, go straight to the PIN.',picture('teacher'));
const hdmiNote = 'The included HDMI cable carries picture and sound only. <strong>The separate USB cable needed for touch was not provided.</strong>';
const batteryTip = 'Check the batteries or charge rechargeable devices.';
const castStart = () =>
 '<div class="privacy compact">'+icon('ShieldCheck')+'<p><strong>Before sharing,</strong> turn on Do Not Disturb and close private apps. Students can see anything that appears on the mirrored screen.</p></div>'+
 '<p>Connect your device to the <strong>same school network</strong> as the board.</p>'+
 '<p>On the board, press <strong>Home</strong>. Tap <strong>Newline Cast</strong> (sometimes called <strong>Screen Sharing</strong>). Leave it open and look for your room name.</p>'+picture('cast');
const castHelp = android => '<details class="cast-help"><summary>Can’t find the board?</summary>'+
 '<p>Check that Wi-Fi is on and Newline Cast is still open. Look for the <strong>room name</strong> shown on your board. The session number is for the DisplayNote app.</p>'+
 (android?'<p>If your device has only <strong>Smart View</strong>, the board may not appear. If your school provides <strong>DisplayNote</strong>, open it, enter the session ID on the board and your name, then tap <strong>Connect</strong>. Choose <strong>Present</strong> if asked, then <strong>Share my screen</strong> and <strong>Start now</strong>.</p>':'<p>If <strong>Screen Mirroring</strong> is missing, check the other pages in Control Center. If you can edit the controls, add Screen Mirroring.</p>')+
 '<p>School network settings can limit sharing. Ask your school technology staff if your device can connect, or '+link('computer','use a computer and the HDMI cable')+'.</p></details>';
const toolbarQuestion = 'Missing the side menus?';
const toolbarSteps = () => steps(
 step('From the Home screen, swipe <strong>down once</strong> from the top edge to open Quick Settings.'),
 step('Swipe <strong>left across the buttons</strong> to see the second page. The two dots below the buttons show which page you’re on.'),
 step('Check <strong>Toolbar Left</strong> and <strong>Toolbar Right</strong>. Tap any that say <strong>Off</strong> so both say <strong>On</strong>.'),
 step('Swipe up to close Quick Settings. Look along both edges of the screen for the menus.'));
const toolbarHelp = () => '<details class="cast-help"><summary>'+toolbarQuestion+'</summary>'+toolbarSteps()+'</details>';
const topics = {
 apple:{title:'Mirror an iPhone or iPad',symbol:'MirrorScreen',color:'rose',body:()=>castStart()+
 head('On your iPhone or iPad')+steps(
 step('Swipe down from the <strong>top-right corner</strong> to open <strong>Control Center</strong>. On an iPhone with a Home button, swipe up from the bottom instead.'),
 step('Tap <strong>Screen Mirroring</strong> <span class="cast-inline">'+icon('MirrorScreen')+'</span> (two overlapping rectangles).'),
 step('Choose your <strong>room name</strong>. If the board shows an <strong>AirPlay passcode</strong>, enter it on your device. Open your lesson.'))+
 '<div class="cast-stop"><strong>Stop sharing</strong><p>Open Control Center, tap <strong>Screen Mirroring</strong>, then <strong>Stop Mirroring</strong>.</p></div>'+castHelp(false)},
 android:{title:'Mirror an Android device',symbol:'CastScreen',color:'green',body:()=>castStart()+
 head('On your Android phone or tablet')+steps(
 step('Swipe down from the top to open <strong>Quick Settings</strong>. Swipe down again to see more controls.'),
 step('Tap <strong>Cast</strong> <span class="cast-inline">'+icon('CastScreen')+'</span> or <strong>Screen Cast</strong>. Some Samsung devices use <strong>Smart View</strong>.'),
 step('Choose your <strong>room name</strong>. If asked, choose one app for privacy or your entire screen to mirror everything. Tap <strong>Start now</strong> if prompted.'))+
 '<div class="cast-stop"><strong>Stop sharing</strong><p>Swipe down and tap <strong>Disconnect</strong> in the Cast notification. You can also reopen <strong>Screen Cast</strong> or <strong>Smart View</strong> and tap <strong>Disconnect</strong>.</p></div>'+castHelp(true)},
 lock:{title:'Lock & unlock the board',symbol:'LockKeyhole',color:'purple',
 body:()=>head('Lock before you step away')+
 '<p>First, '+link('pin','create your own PIN')+' for the <strong>Teacher</strong> profile.</p>'+
 steps(step('Swipe down from the <strong>top edge of the screen</strong> to open Quick Settings.'),
 step('Tap the <strong>onscreen Power icon</strong> just to the right of the gear, near the bottom of the left panel.',picture('shade')),
 step('Choose <strong>Lockdown</strong>. Check that the lock screen appears and <strong>Teacher</strong> asks for a PIN before you walk away.'))+
 head('Unlock when you return')+
 steps(selectTeacher(),step('Type your <strong>board PIN</strong> on the physical keyboard. When students are present, use only that keyboard and keep your keystrokes out of view.'))+
 note('Freezing the picture leaves your account unlocked. If Lockdown is missing or Teacher opens without a PIN, stay with the board and contact your school technology staff.')
 },
 keyboard:{
 title:'Connect the keyboard and mouse',symbol:'Keyboard',next:['sign-in','Sign in to the board'],
 body:()=>steps(
  step('<div class="receiver-intro"><p>Find the small <strong>USB receiver</strong> in the Logitech MK270 box. One receiver connects both the keyboard and mouse.</p><img src="newline-guide/assets/receiver.webp" alt="Small USB receiver with a short black cap and a silver plug"></div>'),
  step('On the lower left front of the board, plug the receiver into <strong>either blue rectangular USB 3.0 port</strong>. The square <strong>Touch 1</strong> port is for a separate USB touch cable (not provided).',picture('receiver')),
  step('Remove any battery tabs. Switch the keyboard <strong>on</strong> at the top right and the mouse <strong>on</strong> underneath. '+batteryTip),
  step('With the board on, move the mouse and look for the pointer. Once you reach the Home screen, test the keyboard by typing a word in the search bar, then clear it.')
 )+privacy()
 },

 'sign-in':{
 title:'Sign in to the board',symbol:'UserRound',next:['pin','Create your own PIN'],
 body:()=>privacy()+'<p>Have your <strong>phone</strong> ready for verification and '+link('keyboard','connect the keyboard and mouse')+'.</p>'+steps(
  step('Press <strong>Power</strong> along the bottom edge to turn on the board.',picture('power')),
  step('On the lock screen, tap the arrow beside the account name and choose the <strong>Teacher</strong> profile. During setup, you’ll '+link('pin','create your own PIN')+'. If you’ve already set one, enter it on the physical keyboard when prompted.',picture('teacher')),
  step('If you’re on the Home screen, open <strong>Drive</strong> and tap <strong>Sign in</strong> if prompted.',picture('drive')),
  step('When Google asks, enter your <strong>MCS email and password</strong> on the physical keyboard. Verify your sign-in on <strong>your phone</strong>.',
    note('If “Android Setup isn’t responding” appears, tap <strong>Close app</strong>. Then try signing in again. '+link('help','Get help if it happens again')+'.')),
  step('Tap your profile picture in Drive. Look for your school email to confirm you’re signed in.')
 )+note('Never enter your password or PIN on this website. If the <strong>Teacher profile</strong> is missing or another teacher’s Google account appears, contact your school technology staff.')
 },
 pin:{title:'Create your own PIN',symbol:'LockKeyhole',color:'purple',
 body:()=>privacy()+'<p>You choose your own PIN to unlock the <strong>Teacher</strong> profile. First, '+link('keyboard','connect the keyboard')+'. If the board asks you to choose a screen lock, select <strong>PIN</strong> and go to step 5. Otherwise, start on the Home screen.</p>'+
 steps(step('Tap the <strong>Settings</strong> gear on the board.',picture('settings')),
 step('Tap <strong>Security &amp; privacy</strong>. On some boards this is called <strong>Security</strong>.'),
 step('Tap <strong>Device unlock</strong> if you see it.'),
 step('Tap <strong>Screen lock</strong>.'),step('Choose <strong>PIN</strong> if you haven’t already. Type a PIN of your choice on the <strong>physical keyboard</strong>, then type it again to confirm.'),
 step('Swipe down from the top of the screen. Tap the onscreen <strong>Power</strong> icon beside the gear, then <strong>Lockdown</strong>. '+link('lock','See how to lock and unlock the board')+'.'))+
 note('Your PIN is separate from your Google password. If a setting is missing or you’re asked for an unfamiliar PIN, contact your school technology staff.')
 },
 computer:{title:'Show my computer',symbol:'Laptop',next:['cables','Check the cables'],
 body:()=>'<p>'+hdmiNote+' Use your computer’s mouse or trackpad to control the lesson.</p>'+steps(step('Wake your computer and make sure it’s connected to the board. '+link('cables','See the cable connections')+'.'),pressHome(),
 step('Tap <strong>Source</strong> on the Home screen.',picture('source')),
 step('Tap the <strong>HDMI</strong> or <strong>USB-C</strong> input that lights up in white. If more than one is lit, match the label beside your cable.'),
 step('Open the lesson on your computer. You should see it on the board.'))+
 note('For touch control with USB-C, use a cable that supports both video and data.')
 },
 cables:{title:'Check the cables',symbol:'Cable',next:['computer','Show my computer'],
 body:()=>'<p>Use the connection that matches your computer. Tap a photo to see all the front ports.</p>'+head('HDMI and USB Touch')+
 '<p>'+hdmiNote+'</p><p>The black cable in the photo is your HDMI backup. Store it when you don’t need it. If you have a USB touch cable, connect it from your computer to the square blue <strong>Touch 1</strong> port just left of HDMI.</p>'+picture('hdmi')+
 head('USB-C')+'<p>Look for the oval <strong>Type-C</strong> port just to the right of the two blue USB 3.0 ports. Use a <strong>USB-C</strong> cable that supports video and data for both picture and touch.</p>'+picture('usb')
 },
 apps:{title:'Open a lesson on the board',symbol:'FolderOpen',color:'teal',
 body:()=>steps(pressHome(),step('Tap <strong>Drive</strong> to find a file, <strong>Slides</strong> for a presentation, or <strong>Chrome</strong> for a website.',picture('apps')),
 step('Open your lesson. In Drive, check <strong>Recent</strong> for files you just used. If asked, '+link('sign-in','sign in with your MCS account')+'.'))+
 note('These boards run Android apps. For a program that runs only on your computer, '+link('computer','show your computer screen')+'.')
 },
 whiteboard:{title:'Use the whiteboard',symbol:'Presentation',color:'purple',
 body:()=>toolbarHelp()+steps(step('Tap the pink <strong>Whiteboard</strong> icon on the side toolbar.',picture('whiteboard')),
 step('Tap the <strong>pen</strong> at the bottom. Write with your finger or the stylus. Use the <strong>eraser</strong> to remove marks.',picture('whitepens')),
 step('Tap <strong>+</strong> near the bottom right for a new page. Tap the page controls beside it to return to an earlier page.'))+
 note('To write on a slide or website you already have open, use '+link('annotate','Annotation')+'.')
 },
 annotate:{title:'Mark up a lesson',symbol:'PencilLine',color:'orange',
 body:()=>toolbarHelp()+'<p>First, open the slide, document, or website you want to write on.</p>'+steps(
 step('Tap the red <strong>Annotation</strong> icon on the side toolbar.',picture('annotation')),
 step('Choose the <strong>pen</strong> or <strong>highlighter</strong> at the bottom and write over your lesson. Choose the <strong>cursor</strong> at the left to interact with the lesson again.',picture('markpens')),
 step('Tap the red <strong>Annotation</strong> icon again to save a screenshot and exit. Your original file stays the same.'))
 },
 freeze:{title:'Freeze the screen',symbol:'Snowflake',
 body:()=>steps(step('Hold the <strong>Brightness</strong> button with the sun symbol for <strong>3 seconds</strong>. The board keeps showing the current picture.',picture('brightness')),
 step('To show your live screen again, hold the same button for <strong>3 seconds</strong>.'))+
 note('Freezing keeps the current image visible and leaves your account unlocked. '+link('lock','Lock the board')+' when you step away.')
 },
 timer:{title:'Set a timer',symbol:'Timer',color:'teal',
 body:()=>steps(pressHome(),step('Tap the yellow <strong>Newline Classroom Tools</strong> app.',picture('tools')),
 step('Choose <strong>Timer</strong>. Set the countdown and tap <strong>Start</strong>.'))+head('While a lesson is open')+'<p>On the side toolbar, tap the purple <strong>Quick Access</strong> toolbox, then choose <strong>Classroom Tools</strong> if it’s available.</p>'+picture('quick')
 },
 sound:{title:'Volume & brightness',symbol:'Volume2',color:'orange',
 body:()=>'<p>Find the two buttons on the right end of the controls along the bottom of your board.</p>'+picture('sound')+head('Adjust the volume')+'<p>Press the <strong>speaker</strong> button briefly. Use the volume control that appears. If the room is still quiet, check the volume on your computer or video.</p>'+head('Adjust the brightness')+'<p>Press the <strong>sun</strong> button briefly and adjust the brightness on screen.</p>'+note('Holding either button for three seconds does something different. The sun freezes the picture and the speaker turns touch on or off.')
 },
 toolbar:{title:'Side toolbar buttons',symbol:'SlidersHorizontal',
 body:()=>'<p>On either side of the board, the buttons run from top to bottom in this order.</p>'+toolbarHelp()+
 '<div class="toolbar-list" role="list">'+[
 [21,'OPS','Switch to the optional computer installed inside the board. If your board has no built-in computer module, skip this button.'],
 [73,'Home','Return to the board’s Home screen.'],
 [124,'Annotation',link('annotate','Write over a slide or website')+'. Tap again to take a screenshot and stop writing.'],
 [177,'Whiteboard',link('whiteboard','Open the whiteboard')+' to write or draw on a blank page.'],
 [229,'White circle','Collapse the toolbar to a single circle. Tap the circle again to show the buttons.'],
 [282,'Quick Access','Open the toolbox for app shortcuts and classroom tools like the '+link('timer','timer')+'.'],
 [334,'Dashboard','Use the sliders icon to open sound and picture settings, including brightness and contrast.'],
 [386,'App switcher','See open apps. Tap one to switch to it, or swipe it up or down to close it.'],
 [437,'Back','Return to the previous screen or exit the current app.']
 ].map(([y,t,msg])=>'<div role="listitem"><span>'+photo('toolbar-icons',79,483,27,Math.max(0,y-23),47,47)+'</span><p><strong>'+t+'</strong> '+msg+'</p></div>').join('')+'</div>'+
 head('Where to look')+picture('toolbar')+head('Front buttons')+picture('controls')+'<p>From left to right, the buttons are <strong>Power</strong>, <strong>Settings</strong>, <strong>Home</strong>, <strong>Brightness</strong> and <strong>Volume</strong>. Press Home to return to the apps on the board.</p>'
 },
 help:{title:'Troubleshooting',symbol:'CircleHelp',
 body:()=>head(toolbarQuestion)+toolbarSteps()+head('“Android Setup isn’t responding”')+
 steps(step('Tap <strong>Close app</strong>. Try signing in again and verify your sign-in on <strong>your phone</strong>.'),
 step('If the message comes back, save any open work. Swipe down from the top of the board, tap the onscreen <strong>Power</strong> icon beside the gear and choose <strong>Restart</strong> if available.'),
 step('Choose <strong>Teacher</strong>, check that the board is online and retry '+link('sign-in','school sign-in')+'. If it happens again or you can’t restart, show the error to your school technology staff. Avoid a factory reset.'))+
 head('I can’t sign in or I don’t know the PIN')+'<p>On the lock screen, tap the arrow beside the account name and '+link('lock','choose Teacher')+'. If the <strong>Teacher profile</strong> is missing or the PIN is unfamiliar, contact your school technology staff.</p>'+
 head('The keyboard or mouse isn’t responding')+'<p>Check both power switches and the battery tabs. The MK270 keyboard takes <strong>2 AAA</strong> batteries and the mouse takes <strong>1 AA</strong>. Move the '+link('keyboard','USB receiver')+' to the other USB 3.0 port on the board. If students are present, wait until the physical keyboard works or the room is empty before entering your PIN.</p>'+
 head('My phone or tablet can’t find the board')+'<p>Open <strong>Newline Cast</strong> on the board and check that both devices are on the same network. Follow the steps for '+link('apple','iPhone or iPad')+' or '+link('android','Android')+'.</p>'+
 head('My computer isn’t showing')+'<p>Wake the computer. Check '+link('cables','where the cables connect')+' and '+link('computer','choose the matching Source')+' on the board.</p>'+
 head('The screen is stuck')+'<p>If you froze the picture, hold the '+link('freeze','Brightness button')+' for three seconds to unfreeze it.</p>'+
 head('Touch isn’t working')+'<p>'+hdmiNote+' Use your computer’s mouse or trackpad. For USB-C, '+link('cables','check the cable connection')+'.</p><p>If you see <strong>“The touch function is locked!”</strong> on the board, hold the <strong>Volume</strong> button for three seconds to turn touch back on.</p>'+picture('volume')+
 head('I can’t hear my lesson')+'<p>Check the '+link('sound','board volume')+' and make sure the video and computer aren’t muted.</p>'+
 note('If your screen looks different or you still need help, contact your school’s digital integration facilitator or technology staff.')
 },
 resources:{title:'Manuals & image credits',symbol:'BookOpen',body:()=>'<p>The front ports and lock screen were photographed on a school board. Other screens, icons and hardware details come from Newline’s guides. Some board views combine those images. The USB receiver is illustrated. App positions and menus can vary by school setup.</p><ul class="resources"><li><a href="https://support.apple.com/en-us/102661">Apple screen mirroring and AirPlay</a></li><li><a href="https://support.displaynote.com/hc/en-us/articles/360017850218-Present-to-Montage-using-Google-Cast">DisplayNote and Google Cast</a></li><li><a href="https://support.google.com/pixelphone/answer/2865484?hl=en">Google Cast on Pixel phones</a></li><li><a href="https://support.displaynote.com/hc/en-us/articles/360017849998-Present-to-Montage-from-an-Android-phone">DisplayNote app for Android</a></li><li><a href="https://newline-interactive.com/wp-content/uploads/2026/06/720310153A-User-Manual_26QULT_3588_newline_EN_V02_US.pdf#page=75">Newline Q Ultra user manual – Quick Settings and Lockdown (pp. 68–69)</a></li><li><a href="https://support.google.com/android/answer/2668665?hl=en">Google’s help for an unresponsive Android app</a></li><li><a href="https://newline-interactive.com/wp-content/uploads/2026/06/Q-Ultra-Series-Quick-Start-Guide.pdf">Newline Q Ultra illustrated quick start (PDF)</a></li><li><a href="https://newline-interactive.com/wp-content/uploads/2026/04/360150146A-QSG_26Q-ULT_3588_newline_EN_V01_US.pdf">Newline Q Ultra front buttons and connections (PDF)</a></li><li><a href="https://www.logitech.com/assets/51191/2/wireless-combo-mk270-setup-guide.pdf">Logitech MK270 keyboard and mouse setup (PDF)</a></li><li><a href="https://support.google.com/android/answer/9079129?hl=en">Google’s screen lock instructions</a></li></ul><p>Guide icons by <a href="newline-guide/assets/lucide-license.txt">Lucide</a>. Typeface by <a href="newline-guide/fonts/OFL.txt">DM Sans</a>.</p>'}
};
const guide=$('#guide'),viewer=$('#viewer'),article=$('#steps');
let origin=null;
const siteTitle=document.title;
function render(){
 const key=location.hash.slice(1);
 if(viewer.open)viewer.close();
 if(!Object.hasOwn(topics,key)){
  if(guide.open) guide.close();
  document.title=siteTitle;
  if(origin)origin.focus({preventScroll:true});
  origin=null;
  return;
 }
 const item=topics[key];
 document.title=item.title+' · '+siteTitle;
 $('#topic-title').textContent=item.title;
 $('#topic-symbol').innerHTML=tile(item.symbol,item.color);
 article.innerHTML=item.body()+'<div class="topic-bottom"><button class="done">'+icon('LayoutGrid')+'All topics</button>'+(item.next?'<a class="btn primary" href="#'+item.next[0]+'">'+item.next[1]+'</a>':key==='help'||key==='resources'?'':'<a href="#help">Troubleshooting</a>')+'</div>';
 if(!guide.open)guide.showModal();
 guide.scrollTop=0;
 $('.close',guide).focus({preventScroll:true});
}
function closeGuide(){
 if(history.state?.guide){history.back();return}
 history.replaceState(null,'',location.pathname+location.search);
 render();
}
function enlarge(k){
 const d=details[k];
 $('#viewer-title').textContent=d.label;
 $('#magnified').innerHTML=d.row || (k==='toolbar'?'<div class="toolbar-expanded">'+pair(k)+'</div>':pair(k))+(d.full?'<div class="reference"><div>'+d.full+'</div></div><p>Scroll across the image to see all the tools.</p>':'');
 viewer.showModal();viewer.scrollTop=0;
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(a&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&e.button===0){
  e.preventDefault();
  if(!guide.open){origin=a;history.pushState({guide:true},'',a.hash)}
  else {history.replaceState(history.state,'',a.hash)}
  render();return;
 }
 const fig=e.target.closest('[data-picture]');
 if(fig){enlarge(fig.dataset.picture);return}
 if(e.target.closest('.done,.close')){viewer.open?viewer.close():closeGuide();return}
 if(e.target===viewer||e.target===guide){
  const r=e.target.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){
   if(viewer.open)viewer.close();else closeGuide();
  }
 }
});
guide.addEventListener('cancel',event=>{event.preventDefault();closeGuide()});
window.addEventListener('popstate',render);
render();

const searchInput = $('#find-topic');
if(searchInput){
 const hints = {
  keyboard:['USB receiver, batteries and power switches','wireless mouse dongle charging'],
  'sign-in':['Teacher profile and Google verification','login log in account phone'],
  pin:['Set up a screen lock for your profile','create pin code password'],
  lock:['Lockdown and returning to the Teacher profile','unlock walk away privacy'],
  computer:['Connect a laptop and choose the right input','chromebook hdmi usb c macbook source'],
  cables:['HDMI, USB-C and the cable for touch control','hdmi cable no touch touchscreen ports'],
  apps:['Find your files, slides and Google Drive','gmail email browser chrome'],
  apple:['Share your screen with AirPlay','apple phone tablet cast wireless wifi screen mirroring'],
  android:['Share your screen with Cast or Smart View','samsung phone tablet wireless wifi screen mirroring'],
  whiteboard:['Pens, erasers and new pages','white board draw writing'],
  annotate:['Write over slides or websites and save a screenshot','annotation pen highlighter draw'],
  freeze:['Keep the current picture on the board','pause unfreeze'],
  timer:['Find the countdown in Classroom Tools','clock toolbox'],
  sound:['Adjust the speakers or screen brightness','audio mute dim loud sound'],
  toolbar:['Restore missing side menus and identify each button','missing side menu sidebar icons toolbar left right ops dashboard quick settings'],
  help:['Sign-in errors, missing profiles and connection problems','android setup popup error forgot pin teacher profile missing not responding'],
  resources:['Newline reference guides and credits','manual pdf']
 };
 const clean = value=>value.toLowerCase().replace(/['’]/g,'').replace(/wi-fi/g,'wifi').replace(/usb[ -]?c\b/g,'usbc').replace(/[^a-z0-9]+/g,' ').trim();
 const index=Object.entries(topics).map(([key,item])=>{
  const [summary,aliases]=hints[key]||['',''];
  const template=document.createElement('template');
  template.innerHTML=item.body();
  return {key,item,summary,fields:[item.title,summary+' '+aliases,template.content.textContent].map(clean)};
 });
 const results=$('#matches'),clear=$('#reset-search'),status=$('#search-count');
 function search(){
  const query=clean(searchInput.value);
  results.replaceChildren();
  status.textContent='';
  clear.hidden=!searchInput.value;
  if(!query)return;
  const tokens=query.split(' ').filter(w=>!['how','can','do','i','a','an','my','to','the','is','on','in','get','for','with','where','are','you','board'].includes(w));
  const words=tokens.length?tokens:[query];
  const ranked=index.map(row=>{
   const scores=words.map(w=>{
    const field=row.fields.findIndex(f=>f.split(' ').some(v=>v.startsWith(w)));
    return [9,6,1][field]||0;
   });
   return {...row,score:scores.every(Boolean)?scores.reduce((a,b)=>a+b,0):0};
  }).filter(row=>row.score).sort((a,b)=>b.score-a.score);
  status.textContent=ranked.length ? ranked.length+' matching topic'+(ranked.length===1?'':'s') : 'No matches. Try a shorter search, like “PIN” or “HDMI”.';
  for(const {key,item,summary} of ranked){
   const a=document.createElement('a');
   a.href='#'+key;
   a.innerHTML=tile(item.symbol,item.color)+'<span class="text"><strong>'+item.title+'</strong><span>'+summary+'</span></span>';
   results.append(a);
  }
 }
 function reset(){searchInput.value='';search();searchInput.focus()}
 clear.addEventListener('click',reset);
 searchInput.addEventListener('input',search);
 searchInput.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();reset()}
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault();results.firstElementChild?.click()}
 });
 search();
}
