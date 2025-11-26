const desktop = document.getElementById('desktop');
const startButton = document.getElementById('start-button');
const startMenu = document.getElementById('start-menu');
const startMenuSearch = document.getElementById('start-menu-search');
const startMenuList = document.getElementById('start-menu-list');
const taskbarApps = document.getElementById('taskbar-apps');
const trayClock = document.getElementById('tray-clock');
const trayDate = document.getElementById('date');
const contextMenu = document.getElementById('context-menu');
const contextRefresh = document.getElementById('context-refresh');
const contextNewFolder = document.getElementById('context-new-folder');
const iconContextMenu = document.getElementById('icon-context-menu');
const iconContextDelete = document.getElementById('icon-context-delete');


// const creates a constant variable you can't reassign getElementById
// finds an element in html with that id get
// each vaiable store a ceratin part of our webpage



//there are some state variables
// let varibles that can change value
let windowZIndex = 10;  // which window should be on top
let windowCount = 0;  // used to give each new window or applicatio a unique id
let currentIcon = null;   // stores which desktop icon is currenctly right clicked




// app registry
//key & value composition  i.e dicitionry
const apps = {
    'file-explorer':{
        name:'File Explorer',
        icon:'images/1.png',
        createWindowContent: createFileExplorerContent
    },
  
    'notepad': {
        name: 'Notepad',
        icon: 'https://icons.iconarchive.com/icons/paomedia/small-n-flat/48/notepad-icon.png',
        createWindowContent: createNotepadContent
      },
      'calculator': {
        name: 'Calculator',
        icon: 'https://icons.iconarchive.com/icons/paomedia/small-n-flat/48/calculator-icon.png',
        createWindowContent: createCalculatorContent
      },
      'music': {
        name: 'Music',
        icon: 'images/music.png',
        createWindowContent: createFileAppContent.bind(null, 'music')
      },
      'video': {
        name: 'Video',
        icon: 'images/video.png',
        createWindowContent: createFileAppContent.bind(null, 'video')

        //.bind9null, 'music' crates a new function where i don't know will have to search more
      },
      'photos': {
        name: 'Photos',
        icon: 'images/gallary.png',
        createWindowContent: createFileAppContent.bind(null, 'photos')
      },
      'recycle-bin': {
        name: 'Recycle Bin',
        icon: 'images/recycle.png',
        createWindowContent: createControlPanelContent
      }

};

// apps is an object where key is an app id
//value is another object where name is displaynname, icon is icon url, 
//createWindowContent is a function that fills the window content

apps['image-viewer-temp'] = { name: 'Viewer', icon: '1.png', createWindowContent: (c) => { c.innerHTML = ''; } };
apps['media-player-temp'] = { name: 'Player', icon: '1.png', createWindowContent: (c) => { c.innerHTML = ''; } };

//temporarty apps for media viewrs
// a simple image and media player, c.innerHTMl =''clears it ( so you'ff fill it later when opening image, audio or video)



// default deskstop icon position
const defaultIconPositions = [
    { app: 'file-explorer', x: 20, y: 20 },
    { app: 'notepad', x: 20, y: 500 },
    { app: 'calculator', x: 20, y: 180 },
    { app: 'music', x: 20, y: 260 },
    { app: 'video', x: 20, y: 340 },
    { app: 'photos', x: 20, y: 420 },
    { app: 'recycle-bin', x: 20, y: 100 },
  ];
// app which app  this icon represent and x/y porition in pixels ont hte desktop


const openWindows = new Map();
//a map object that your using to keep track of all currently opened windows in web OscillatorNode.apply


// format time for tray clock
function formatTime(date){
    let h = date.getHours(); // creates a variable name h (hours) & get current hour as 0-23
    let m = date.getMinutes(); // creates a varuable m storign minutes and get miutes in 0-59
    let ampm = h>=12 ?'PM' : 'AM';
    //if hour h >= 12 ternary operator opertates
    // tat is ? 'pm : 'am true : false
    h = h % 12;
    // converts 24 hour format into 12
    // 13%12 = 1
    h = h ? h : 12;
    m = m < 10 ? '0' + m: m;
    // if minute is single digit character liek 4 -8 add  0 in from of it
    return h + ':' + m + ' ' + ampm;
    // return h (ours) + minutes + am or pm

}
 // what does format time(date) doconverts a rock format eadable 12-hour cl

function formatDate(date){
    const options = { month: '2-digit', day: '2-digit', year: 'numeric'};
    return date.toLocaleDateString(undefined, options); 
}
// options object will be used to tell javasscript how to format the date.
// date - the data object passed in
// to LocaleDateString build in date method// undefined bemans will use the browser's default locale9user languae/region
// and opoitons means will use the format deined above


function updateClock(){
    const now = new Date();
    trayClock.textContent = formatTime(now);
    trayDate.textContent = formatDate(now);
}

setInterval(updateClock, 1000);
// to run updateClock function every second

updateClock();
// running the update clock





// create desktop icons from default positions
function createDesktopIcons(){   // doesn't take any arguments
    desktop.innerHTML = '';  // this clears the desktop

    defaultIconPositions.forEach(pos => { // array defaultIconPositions
// for each element name furing the loop
// for each item in pos run this function code
        const app = apps[pos.app];
        // read the app property from the current pos

        if (!app) return; // if nulll exit the funtion


        const icon = document.createElement('div'); // declares a constant named icon

        icon.className='desktop-icon';
        icon.dataset.app = pos.app; // accesses the element's data attribute as a object
        //.app creates or uses a data attribute called data-app  
        // thea app key from current position object = pos.app
        // this line creates
        // <div class="desktop-icon" data-app="file-exploree">
        // so later you can read con.dataset.app to know which app to open 

        icon.style.left = pos.x +'px'; 
        // osition the icon horizontaly
        icon.style.top = pos.y + 'px';



        //creating the icon graphic
        const img = document.createElement('img');
        img.src = app.icon;
        icon.appendChild(img);

        //text under the icon
    
        const label = document.createElement('div');
        label.textContent = app.name;
        icon.appendChild(label);


        desktop.appendChild(icon);   // adding all the made apps in desktop
// appending icon into the dsktop div

        makeIconDraggable(icon); //  a function to create the icon draggable

        icon.addEventListener('dblclick', () => { // open the app when double clicked
            openApp(pos.app);  
        });

    });

}


// 515
// on hold
  // Make desktop icon draggable
  function makeIconDraggable(icon) {
    let offsetX, offsetY;
    let dragging = false;

    icon.addEventListener('mousedown', e => {
      if (e.button !== 0) return; // Only left click
      dragging = true;
      const rect = icon.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      e.preventDefault();
      focusWindow(null); // defocus any window when dragging icon
    });
    window.addEventListener('mousemove', e => {
      if (!dragging) return;
      let newLeft = e.clientX - offsetX;
      let newTop = e.clientY - offsetY;

      // Clamp within desktop bounds
      const desktopRect = desktop.getBoundingClientRect();
      const iconRect = icon.getBoundingClientRect();
      if (newLeft < 0) newLeft = 0;
      if (newTop < 0) newTop = 0;
      if (newLeft + iconRect.width > desktopRect.width) newLeft = desktopRect.width - iconRect.width;
      if (newTop + iconRect.height > desktopRect.height) newTop = desktopRect.height - iconRect.height;

      icon.style.left = newLeft + 'px';
      icon.style.top = newTop + 'px';
    });
    window.addEventListener('mouseup', e => {
      if (dragging) {
        dragging = false;
      }
    });
  }




  function saveIconPositions() {
    const icons = Array.from(document.querySelectorAll('.desktop-icon')).map(ic => ({
      app: ic.dataset.app,
      left: ic.style.left,
      top: ic.style.top
    }));
    localStorage.setItem('desktop-icons', JSON.stringify(icons));
  }
  
  function loadIconPositions() {
    const raw = localStorage.getItem('desktop-icons');
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
  }


//on hold



// function to create the window when opening an application

function createWindow(appKey) {  // appkey is a parameter when someone calls notepad then appkey==notead and works for it (input/parameter)

  const app = apps[appKey];  //app sis the obect registery created before
 // appKey(if notead) give me the property of notepad ,, whose key equals to appKey
  if(!app) return;
  //if no app seelcetd for this appkey exit the function and don't create a window


  const win = document.createElement('div');   // creating a div and saving it in win constant
  win.classList.add('window');      //classlist is the list of classes in thsi element
  // and adding window to that list of classes

  // adding styling through js
  win.style.top = "100px";
  win.style.left = "100px";
  win.style.width = "480px";
  win.style.height = "360px";


  win.dataset.appKey = appKey;
  // win.dataset accesse the data attributes
 // .appKey creates data-appkey =
  // appKey assigns current app key to this dataset field

  // if app key is 'notepad' the html wil ad adata-app-key  = "notepad"

  win.dataset.windowId = ++windowCount;

//windowCount is the global variable declared first
//++window count mean incrementing it by 1 and returning th new value
// win.dataset.windowId setss data-window-id attribute




// now for the window header
const header = document.createElement('div');
header.className  = 'window-header';
header.setAttribute('aria-label', app.name + 'window');
//app.name is the human readable name from apps like notepad




const title = document.createElement('div');
title.className = 'title';
title.textContent = app.name;

// text content sets the plain text inside the element
// app.name example File Explorer

// shoign the window title



// now the container that will hold 3 buttons min, max, close

const controls = document.createElement('div');
controls.className = 'window-controls';

// minimize button
const btnMin = document.createElement('button');  // creating a button
btnMin.innerHTML= '&#8211;'  // which is minus sign
btnMin.title = 'Minimize';  //which will become tooltip text


// max button
const btnMax = document.createElement('button');  // creating a button
btnMax.innerHTML= '&#9744;'  // square sign
btnMax.title = 'Maximixe';  //which will become tooltip text

// close button
const btnClose = document.createElement('button');  // creating a button
btnClose.innerHTML= '&#10005;'  // which is close sign x
btnClose.title = 'Close';  //which will become tooltip text

controls.append(btnMin,btnMax,btnClose); // appending all 3 to controls
header.append(title, controls);  // appednign title and controls ini header
// header gets title on one side and controls on other
win.appendChild(header);  //appendign header in windows



// window content area

const content = document.createElement('div');
content.className ='window-content';
app.createWindowContent(content);
win.appendChild(content);



// Resize handle
const resizeHandle = document.createElement('div');
resizeHandle.className = 'resize-handle';
win.appendChild(resizeHandle);

desktop.appendChild(win);
// appending window to desktop 

// main os background mein win to add karna

// now the window is actually visbile onthe screeen




focusWindow(win);
//calls focuswindow funtion to bring it to front by increasign it's z index


// adding event listener to close, min, max

btnClose.addEventListener('click', ()=>{
  closeWindow(win);
});
//remove taksbar button
//deletes open window



btnMin.addEventListener('click', () => {
  minimizeWindow(win);
});

btnMax.addEventListener('click', ()=>{
  toggleMaximizeWindow(win, btnMax);
});


makeDraggable(win, header);
makeResizable(win, resizeHandle);

win.addEventListener('mousedown', () => {
  focusWindow(win);
});
win.addEventListener('focus', () => {
  focusWindow(win);
});


//either maximise or restore size by calling toggleMximizse winodw

// now adding opned applicaiton in taskbar
addToTaskbar(win, app);// creates taskbar button with app.anme


openWindows.set(win.dataset.windowId, win);
// lets you loop througgh opne windows


return win;

}




// simple indexdb helper

// this function will help open or create an indexedDB database easily
// what this does is creates a database inside the browser where os can store dat permanently
// so when you create something or save somethign it won't be lost when you refresh it or close  it.

// asynchronus task is someting that takes time to completer so javascript 
// does not wait for it to finsh ( it runs in background) and moves forward on other process
// promise is a special objec that represents an async task that will fiinish later


function openDb(dbName = 'BrowserOSDB', version=1){
  // create a function that opens an indexedDB with a name and version
  return new Promise((resolve, reject) =>{ // sends a value back when the fuction is called
   
    const req = indexedDB.open(dbName, version); // start pening the database &
    // store the request object insise req constant
  
    req.onupgradeneeded =(e) => {   // event riggereed when database needs setup or uprade
      const db = e.target.result;
      if(!db.objectStoreNames.contains('files')){
        const store = db.createObjectStore('files', {keyPath: 'id'});
        // create a data storage named files where each items is uniquely identified by id
        store.createIndex('type', 'type', {unique: false});

      }
    };
    req.onsuccess = () => resolve(req.result);
    // on success trigger when db succesfully ges opned
    // resolve retunr the database connecytion i.e if successfull return the opened database

    req.onerror = () => reject(req.error);
    // if failed return error to promise

    // summary of this
    // opnens an indexedDB database
    // creates if it doesn't exist
    // creates a store9files if missing
    //add an inde for fast searcing 
    //returnasn promise you can use
  });
}





async function saveFileToDb({ id, name, type, blob }) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('files', 'readwrite');
    const store = tx.objectStore('files');
    store.put({ id, name, type, blob, created: Date.now() });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function getFilesByType(type) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('files', 'readonly');
    const store = tx.objectStore('files');
    const idx = store.index('type');
    const req = idx.getAll(type);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function getFileById(id) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('files', 'readonly');
    const store = tx.objectStore('files');
    const req = store.get(id);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function deleteFileById(id) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('files', 'readwrite');
    const store = tx.objectStore('files');
    const req = store.delete(id);
    req.onsuccess = () => resolve(true);
    req.onerror = () => reject(req.error);
  });
}

// inside db chatgpt


// crating file explorer content
// container is where file explorrer will appear 
function createFileExplorerContent(container){
  container.innerHTML = '';   
  const pathBar = document.createElement('div');
  pathBar.style.background= '#0078d7';
  pathBar.style.color = 'white';
  pathBar.style.padding = '4px 8px';
  pathBar.textContent='My Computer';
  container.appendChild(pathBar);

  // MAKING C D AND E
  const list = document.createElement('div');
  list.style.padding = '10px';
  list.style.display = 'flex';
  list.style.flexWrap = 'wrap';
  list.style.gap = '10px';


  // creating an array named items and saving the list of folders in it
  const items = [
    {name: 'Local Disk (C:)', icon: 'images/1.png'},
    {name: 'Local Disk (D:)', icon: 'images/1.png'},
    {name: 'Documents', icon: 'images/1.png'},
    {name: 'Pictures', icon: 'images/1.png'},
  ];

  items.forEach(item =>{
 const itemDiv = document.createElement('div');
 itemDiv.style.width = '80px';
 itemDiv.style.textAlign='center';
 itemDiv.style.cursor ='default';
 itemDiv.tabIndex =0;

 const img = document.createElement('img');
 img.src = item.icon;
 img.style.width = '48px';
 img.style.height ='48px';
 img.style.marginBottom ='48px';

 const label = document.createElement('div');
 label.textContent = item.name;
 label.style.fontSize = '12px';
 label.style.color = '#333';

 //appending imaeg and the label in itemdiv
 itemDiv.append(img, label);

 // now appednign itemDiv to list
list.appendChild(itemDiv);

itemDiv.addEventListener('dblclick',()=>{
  alert("Not implemented")
});


  });

  container.appendChild(list);


}




/// now notepad content
function createNotepadContent(container){
  container.innerHTML ='';
  const textarea = document.createElement('textarea');
  textarea.setAttribute('aria-label', 'Notepad Editor');
  container.appendChild(textarea);
}


// create calculator content simple
function createCalculatorContent(container){
  container.innerHTML ='';
  const display = document.createElement('input');
  display.type = 'text';
  display.readOnly = true;
  display.style.width = '100%';
  display.style.height = '40px';
  display.style.fontSize = '20px';
  display.style.textAlign = 'right';
  display.style.marginBottom = '10px';
  container.appendChild(display);


  // defining button array
  const buttons = [
    ['7','8','9','/'],
      ['4','5','6','*'],
      ['1','2','3','-'],
      ['0','.','=','+']
  ];



const btnContainer = document.createElement('div');
btnContainer.style.display = 'grid';
btnContainer.style.gridTemplateColumns = 'repeat(4, 1fr)';
btnContainer.style.gap = '5px';

// now using button arrayc
buttons.flat().forEach(label =>{  //button.flat() convrts thearray into one long list
  // for each meaning runnign it thorugh for each item in array by label
  const btn = document.createElement('button');
  btn.textContent = label;
  btn.style.fontSize = '18px';
  btn.style.padding = '10px';
  btn.style.cursor = 'pointer';
  btn.addEventListener('click', ()=>{
    if(label === '='){
      try{
        display.value = eval(display.value) || '';  // eval is a javascipt function tat evaluates mathematics
      } catch{
        display.value = 'Error';
      }
    }
    else{
      if(display.value === 'Error') display.value = '';
      display.value += label;
    }
  } );
  btnContainer.appendChild(btn);

});

container.appendChild(btnContainer);


}





// creating control panel content
function createControlPanelContent(container){
  container.innerHTML = '<h3> Control Panel Here (Not Implemented yet)</h3>'
}







// opening an app by key
// it lets you open  a app and if it is open doesn't let you create copies of the same

function openApp(appKey){
  for(let win of openWindows.values()){   //check if an window is open loops one by one
    if(win.dataset.appKey === appKey){ // check is that app you clicked is already oppended
      if(win.style.display === 'none'){   // if it is minimzed it's maximised
        win.style.display= 'flex';
      }
      focusWindow(win);   // fouces the window from behind
      return;
    }
  }
  createWindow(appKey); // if it doen't exist or is not open it creates it
}



// now start menu app list


function populateStartMenuList(){ // if nothign is passed default is  empty
  startMenuList.innerHTML = '';  //clearing anythign before that if
  // looping through all apps and creating button for each app
  Object.entries(apps).forEach(([key, app])=>{ // selecting all the applications
    const btn = document.createElement('button');
    btn.textContent = app.name; // creating button and naming that button to the app
     btn.setAttribute('aria-label', 'launch' + app.name);

     const img = document.createElement('img');
     img.src = app.icon;
     btn.prepend(img);
     btn.addEventListener('click', ()=>{
      openApp(key);
      toggleStartMenu(false);
     });
     startMenuList.appendChild(btn);

  });
  

  // adding btn to menu list and adding image t the button itself


}






function toggleStartMenu(show){
  if(typeof show === 'undefined'){
    show = startMenu.style.display !== 'flex';  //if start if vidible nothign if it is not it makes it visible

  }

  if(show){
    populateStartMenuList()// showign the list
    startMenu.style.display = 'flex';
  }else{
    startMenu.style.display = 'none';
  }

}


// to double click and open a app
//desktop icon double click open app
desktop.addEventListener('dblclick', e =>{
  const icon = e.target.closest('.desktop-icon'); // closest detects whic icnon was clicked
  if(!icon) return;
  const appKey = icon.dataset.app;  // gets the anme of the icon presed
  if (appKey) openApp(appKey);  // if that specific appkey exists it calles the funciton that opens it
});




// start button clcik
startButton.addEventListener('click', ()=>{
  toggleStartMenu();
})
// if clicked the start button it will show the start menu



// to close the start menu on outside click
document.addEventListener('click', e => {
  if (!startMenu.contains(e.target) && e.target !== startButton) {
    toggleStartMenu(false);
  }
});



  



  // Context menu when clicked on desktop empty space
  desktop.addEventListener('contextmenu', e => {  // e is event object
    if (e.target.closest('.desktop-icon')) return;  //checks if we cliked on a icon
    e.preventDefault();  //stops default browser menu form oepnign
    showContextMenu(e.clientX, e.clientY);  // sends exact cursor pointer
  });

  document.addEventListener('click', () => {
    contextMenu.style.display = 'none';
    iconContextMenu.style.display = 'none';
  });// ui clicked anywhere else the meny gets hidden

  function showContextMenu(x, y) {   // recieves x and y from mouse
    contextMenu.style.display = 'block';    // makes menu visible
    const rect = contextMenu.getBoundingClientRect();   // this is used to prevent meny from going out of screen
    if (x + rect.width > window.innerWidth) {
      x = window.innerWidth - rect.width - 10;
    }
    if (y + rect.height > window.innerHeight) {
      y = window.innerHeight - rect.height - 10;
    }
    contextMenu.style.left = x + 'px';
    contextMenu.style.top = y + 'px';
// keeps if from overflowing try
  }


  // Icon context menu (for desktop icons)
  desktop.addEventListener('contextmenu', e => {   // or desktop icons
    const icon = e.target.closest('.desktop-icon');  // open if neae or child of desktop icon
    if (!icon) return;  // return nothing if clicked not in icon
    e.preventDefault();  // preventing the browser from shoing dfault option
    currentIcon = icon;   //
    showIconContextMenu(e.clientX, e.clientY);  //  displays menu at cursor
  });

  function showIconContextMenu(x, y) {
    iconContextMenu.style.display = 'block';
    const rect = iconContextMenu.getBoundingClientRect();  // to stop from going out of boundry
    if (x + rect.width > window.innerWidth) {
      x = window.innerWidth - rect.width - 10;
    }
    if (y + rect.height > window.innerHeight) {
      y = window.innerHeight - rect.height - 10;
    }
    iconContextMenu.style.left = x + 'px';
    iconContextMenu.style.top = y + 'px';
  }

  iconContextDelete.addEventListener('click', () => {
    if (currentIcon) {
      currentIcon.remove();
      currentIcon = null;
      iconContextMenu.style.display = 'none';
    }
  });  // deleting icon if cliked on delete 

 

  window.addEventListener('resize', () => { // for resizing the opned window app
    openWindows.forEach(win => {
      if (win.dataset.maximized === 'true') {
        win.style.width = window.innerWidth + 'px';
        win.style.height = (window.innerHeight - 40) + 'px';
      }
    });
  });


  
  // Focus window and set z-index
function focusWindow(win) {
  if (!win) return;
  windowZIndex++;
  win.style.zIndex = windowZIndex;

  // Highlight focused window
  openWindows.forEach(w => w.classList.remove('focused'));
  win.classList.add('focused');
}



// Add window to taskbar
function addToTaskbar(win, app) {
  const existing = taskbarApps.querySelector(`[data-window-id="${win.dataset.windowId}"]`);
  if (existing) return;

  const btn = document.createElement('button');
  btn.className = 'taskbar-btn';
  btn.dataset.windowId = win.dataset.windowId;
  btn.textContent = app.name;

  btn.addEventListener('click', () => {
    if (win.style.display === 'none') {
      win.style.display = 'flex';
      focusWindow(win);
    } else {
      minimizeWindow(win);
    }
  });

  taskbarApps.appendChild(btn);
}

// Minimize window
function minimizeWindow(win) {
  win.style.display = 'none';
}

// Maximize / restore window
function toggleMaximizeWindow(win, btnMax) {
  if (win.dataset.maximized === 'true') {
    // restore
    win.style.width = win.dataset.prevWidth;
    win.style.height = win.dataset.prevHeight;
    win.style.top = win.dataset.prevTop;
    win.style.left = win.dataset.prevLeft;
    win.dataset.maximized = 'false';
    btnMax.innerHTML = '&#9744;'; // square
  } else {
    // store current size and position
    win.dataset.prevWidth = win.offsetWidth + 'px';
    win.dataset.prevHeight = win.offsetHeight + 'px';
    win.dataset.prevTop = win.offsetTop + 'px';
    win.dataset.prevLeft = win.offsetLeft + 'px';

    // maximize
    win.style.top = '0px';
    win.style.left = '0px';
    win.style.width = window.innerWidth + 'px';
    win.style.height = (window.innerHeight - 40) + 'px';
    win.dataset.maximized = 'true';
    btnMax.innerHTML = '&#9633;'; // restore symbol
  }
}

// Close window and remove taskbar button
function closeWindow(win) {
  const btn = taskbarApps.querySelector(`[data-window-id="${win.dataset.windowId}"]`);
  if (btn) btn.remove();
  openWindows.delete(win.dataset.windowId);
  win.remove();
}

// Update maximized windows on resize
window.addEventListener('resize', () => {
  openWindows.forEach(win => {
    if (win.dataset.maximized === 'true') {
      win.style.width = window.innerWidth + 'px';
      win.style.height = (window.innerHeight - 40) + 'px';
    }
  });
});


  createDesktopIcons();


// Refresh desktop: reload the page
contextRefresh.addEventListener('click', () => {
  contextMenu.style.display = 'none';
  location.reload(); // reloads the whole page
});



 


// crated by ai
/// ai \// Create Media file app content (music, video, photos)
  async function createFileAppContent(type, container) {
    container.innerHTML = '';
  
    const controls = document.createElement('div');
    controls.className = 'file-app-controls';
  
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    if (type === 'photos') fileInput.accept = 'image/*';
    if (type === 'music') fileInput.accept = 'audio/*';
    if (type === 'video') fileInput.accept = 'video/*';
    controls.appendChild(fileInput);
  
    const addButton = document.createElement('button');
    addButton.textContent = 'Upload';
    controls.appendChild(addButton);
    container.appendChild(controls);
  
    const list = document.createElement('div');
    list.className = 'file-list';
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = '6px';
    container.appendChild(list);
  
    async function renderFiles() {
      list.innerHTML = '';
      const files = await getFilesByType(type);
      files.forEach(f => {
        const item = document.createElement('div');
        item.className = 'file-item';
        item.style.display = 'flex';
        item.style.alignItems = 'center';
        item.style.justifyContent = 'space-between';
  
        const title = document.createElement('div');
        title.textContent = f.name;
        title.style.cursor = 'pointer';
  
        const controls = document.createElement('div');
  
        const playBtn = document.createElement('button');
        playBtn.textContent = 'Open';
        playBtn.addEventListener('click', async () => {
          const rec = await getFileById(f.id);
          if (!rec) return alert('File missing');
          const url = URL.createObjectURL(rec.blob);
          if (type === 'photos') {
            // show in new window
            openImageViewer(url);
          } else if (type === 'music') {
            openMediaPlayer(url, 'audio');
          } else if (type === 'video') {
            openMediaPlayer(url, 'video');
          }
        });
  
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', async () => {
          await deleteFileById(f.id);
          renderFiles();
        });
  
        controls.appendChild(playBtn);
        controls.appendChild(delBtn);
  
        item.appendChild(title);
        item.appendChild(controls);
        list.appendChild(item);
      });
    }
  
    addButton.addEventListener('click', async () => {
      const file = fileInput.files[0];
      if (!file) return alert('Choose a file first');
      const id = `${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
      const blob = file.slice(0, file.size); // copy
      await saveFileToDb({ id, name: file.name, type, blob });
      fileInput.value = '';
      renderFiles();
    });
  
    // helper viewers
    function openImageViewer(url) {
      const w = createWindow('image-viewer-temp');
      const content = w.querySelector('.window-content');
      content.innerHTML = `<img src="${url}" style="max-width:100%; max-height:100%"/>`;
    }
    function openMediaPlayer(url, mediaType) {
      const w = createWindow('media-player-temp');
      const content = w.querySelector('.window-content');
      if (mediaType === 'audio') {
        content.innerHTML = `<audio controls src="${url}" style="width:100%"></audio>`;
      } else {
        content.innerHTML = `<video controls src="${url}" style="width:100%; height:100%"></video>`;
      }
    }
  
    renderFiles();
  }






  
//on hold
// Make a window resizable from bottom-right corner
function makeResizable(win, handle) {
  let startX, startY, startWidth, startHeight, resizing = false;

  handle.addEventListener('mousedown', e => {
    e.preventDefault();
    resizing = true;
    startX = e.clientX;
    startY = e.clientY;
    startWidth = win.offsetWidth;
    startHeight = win.offsetHeight;
    focusWindow(win);
  });

  window.addEventListener('mousemove', e => {
    if (!resizing) return;
    const newWidth = startWidth + (e.clientX - startX);
    const newHeight = startHeight + (e.clientY - startY);

    win.style.width = Math.max(newWidth, 200) + 'px';
    win.style.height = Math.max(newHeight, 100) + 'px';
  });

  window.addEventListener('mouseup', () => {
    resizing = false;
  });
}


  // not adding this
  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if ((e.key === 'Meta' || (e.ctrlKey && e.key === 'Escape'))) {
      e.preventDefault();
      toggleStartMenu();
    }
    if (e.key === 'Escape') {
      toggleStartMenu(false);
    }
  });








// ------ AI Assistant UI logic ------
const aiToggle = document.getElementById('ai-toggle');
const aiChat = document.getElementById('ai-chat');
const aiClose = document.getElementById('ai-close');
const aiMessages = document.getElementById('ai-messages');
const aiInput = document.getElementById('ai-input');
const aiSend = document.getElementById('ai-send');

aiToggle.addEventListener('click', () => {
  aiChat.style.display = aiChat.style.display === 'none' ? 'flex' : 'none';
  if (aiChat.style.display !== 'none') aiInput.focus();
});
aiClose.addEventListener('click', () => aiChat.style.display = 'none');

function appendAiMsg(text, who='assistant') {
  const div = document.createElement('div');
  div.style.margin = '6px 0';
  div.style.padding = '8px';
  div.style.borderRadius = '6px';
  if (who === 'user') {
    div.style.alignSelf = 'flex-end';
    div.style.background = '#d0f0ff';
    div.textContent = text;
  } else {
    div.style.alignSelf = 'flex-start';
    div.style.background = '#fff';
    div.textContent = text;
  }
  aiMessages.appendChild(div);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

async function sendAiMessage() {
  const text = aiInput.value.trim();
  if (!text) return;
  appendAiMsg(text, 'user');
  aiInput.value = '';
  appendAiMsg('...', 'assistant');
  // call backend proxy
  try {
    const resp = await fetch('/api/chat', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ message: text, sessionId: 'local' })
    });
    const data = await resp.json();
    // simple extract
    const reply = data?.choices?.[0]?.message?.content ?? (data?.error || 'No response');
    // remove the trailing '...' last assistant message
    // replace last assistant message:
    const last = aiMessages.querySelector('div:last-child');
    if (last && last.textContent === '...') last.textContent = reply;
    else appendAiMsg(reply, 'assistant');
  } catch (err) {
    console.error(err);
    appendAiMsg('Error: could not reach assistant', 'assistant');
  }
}

aiSend.addEventListener('click', sendAiMessage);
aiInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendAiMessage(); });




// weather 
const weatherWidget = document.getElementById('weather-widget');

async function loadWeather(city='auto') {
  weatherWidget.innerHTML = 'Loading weather...';
  try {
    // If 'auto' use geolocation if available
    let lat, lon;
    if (city === 'auto' && navigator.geolocation) {
      const pos = await new Promise((res, rej) => navigator.geolocation.getCurrentPosition(res, rej));
      lat = pos.coords.latitude; lon = pos.coords.longitude;
    }
    // Replace YOUR_API_KEY below with your key. You can also proxy through your backend.
    const API_KEY = 'YOUR_OPENWEATHER_API_KEY';
    let url;
    if (lat && lon) {
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
    } else {
      url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
    }
    const r = await fetch(url);
    if (!r.ok) throw new Error('Weather fetch failed');
    const data = await r.json();
    renderWeather(data);
  } catch (err) {
    console.error(err);
    weatherWidget.innerHTML = 'Weather unavailable';
  }
}

function renderWeather(d) {
  const name = d.name;
  const temp = Math.round(d.main.temp);
  const desc = d.weather[0].description;
  const icon = `http://openweathermap.org/img/wn/${d.weather[0].icon}@2x.png`;
  weatherWidget.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;">
      <img src="${icon}" style="width:60px;height:60px"/>
      <div>
        <div style="font-weight:bold">${name}</div>
        <div>${temp}°C · ${desc}</div>
      </div>
    </div>
  `;
}

// attempt to load on start
loadWeather();





