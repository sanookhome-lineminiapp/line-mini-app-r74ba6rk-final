// Import stylesheets
import './style.css';

// 14.2. Is mobile ?
import { isMobile } from './script.js';

// Body element
const body = document.querySelector("#body");

// Environment elements
const os = document.querySelector("#os");
const appLanguage = document.querySelector("#appLanguage");
const sdkVersion = document.querySelector("#sdkVersion");
const lineVersion = document.querySelector("#lineVersion");
const isInClient = document.querySelector("#isInClient");
const isLoggedIn = document.querySelector("#isLoggedIn");
const type = document.querySelector("#type");

// Profile elements
const email = document.querySelector("#email");
const userId = document.querySelector("#userId");
const pictureUrl = document.querySelector("#pictureUrl");
const displayName = document.querySelector("#displayName");
const statusMessage = document.querySelector("#statusMessage");

// Message elements
const btnSend = document.querySelector("#btnSend");
const btnShare = document.querySelector("#btnShare");

// Window elements
const btnOpenWindow = document.querySelector("#btnOpenWindow");
const btnCloseWindow = document.querySelector("#btnCloseWindow");

// QR elements
const qrCode = document.querySelector("#qrCode");
const btnScanCode = document.querySelector("#btnScanCode");

// Shortcut element
const btnShortcut = document.querySelector("#btnShortcut");

// Friendship element
const friendship = document.querySelector("#friendship");

// Authentication elements
const accessToken = document.querySelector("#accessToken");
const idToken = document.querySelector("#idToken");
const btnLogIn = document.querySelector("#btnLogIn");
const btnLogOut = document.querySelector("#btnLogOut");

// Service Message elements
const serviceMessage = document.querySelector("#serviceMessage");
const btnServiceMessage = document.querySelector("#btnServiceMessage");

// 1.1. Specify your LIFF ID
const liffId = "2009780412-HrCzi2kc";

async function main() {
  // 1.2. Initialize LIFF SDK
await liff.init({ liffId });
  // 2.2. Call getEnviroment();
  getEnviroment();
  // 2.3. Try a function
switch (liff.getOS()) {
  case "android": body.style.backgroundColor = "#0081C7"; break;
  case "ios": body.style.backgroundColor = "#eeeeee"; break;
   case "web": // PC / Windows / Mac / Browser
  body.style.backgroundColor = "#EE3223";
  break;

}

// utou, group, room, external, none
type.append(liff.getContext().type);
  // 3.2. Call getUserProfile();

  // 5. Is in client ?
 if (liff.isInClient()) {
   getUserProfile();
 
   // 9.3. Display send messages button
   btnSend.style.display = "block";
 
   // 10.3. Call manageViewForLoggedInUser();
   manageViewForLoggedInUser();
 
   // 15.2. Call getFriendship();
 
   // 16.2. Call getAuthentication();
   getAuthentication();
 } else {
   // 18. Bonus: Servive In-App browser
  if (liff.isInClient()) {
    getUserProfile();
  
    // 9.3. Display send messages button
  
    // 10.3. Call manageViewForLoggedInUser();
  
    // 15.2. Call getFriendship();
  
    // 16.2. Call getAuthentication();
  } else {
    // 18. Bonus: Servive In-App browser
  if (isMobile()) {
    window.location.replace(`line://app/${liffId}`);
    setTimeout(() => { window.close(); }, "5000");
    return;
  }
    // 6. Is logged in ?
    btnLogIn.style.display = "block";
    btnLogOut.style.display = "none";
  }
  
  // 12.2. Display open window button
  
  // 13.2. Display close window button
 
   // 6. Is logged in ?
   if (liff.isLoggedIn()) {
     getUserProfile();
     btnLogIn.style.display = "none";
     btnLogOut.style.display = "block";
   
     // 10.4. Call manageViewForLoggedInUser();
     manageViewForLoggedInUser();
   
     // 15.3. Call getFriendship();
   
     // 16.3. Call getAuthentication();
     getAuthentication();
   } else {
     btnLogIn.style.display = "block";
     btnLogOut.style.display = "none";
   }
 }
 
 // 12.2. Display open window button
btnOpenWindow.style.display = "block";
 
 // 13.2. Display close window button
 btnCloseWindow.style.display = "block";
}
main();

function getEnviroment() {
  // 2.1. Get environment info
 // android, ios, web
// android, ios, web
os.append(liff.getOS());

appLanguage.append(liff.getAppLanguage());
sdkVersion.append(liff.getVersion());
lineVersion.append(liff.getLineVersion());
isInClient.append(liff.isInClient());
isLoggedIn.append(liff.isLoggedIn());

// utou, group, room, external, none
type.append(liff.getContext().type);
}

async function getUserProfile() {
  // 3.1. Get basic profile
const profile = await liff.getProfile();
pictureUrl.src = profile.pictureUrl;
userId.append(profile.userId);
displayName.append(profile.displayName);
statusMessage.append(profile.statusMessage);
  // 4. Get email
  email.append(liff.getDecodedIDToken().email);
}

function manageViewForLoggedInUser() {
  // 10.2. Display share messages button
btnShare.style.display = "block";
  
  // 11.2. Display QR code button
  btnScanCode.style.display = "block";

  // 14.3. Display add shortcut button"
  if (isMobile()) {
    btnShortcut.style.display = "block";
  }

  // 17.2. Display service message button
}

btnLogIn.onclick = () => {
  // 7. Perform login
  liff.login();
}

btnLogOut.onclick = () => {
  // 8. Perform logout
  liff.logout();
  window.location.reload();
}

btnSend.onclick = async() => {
  // 9.1. Check context
  if (!["none", "external"].includes(liff.getContext()).type) {
    // 9.2. Send messages
    await liff.sendMessages([
      {
        type: "sticker",
        packageId: "1",
        stickerId: "1"
      },
      {
        type: "text",
        text: "This message was sent by sendMessages()"
      }
    ]);
    alert("Message sent");
  }
}

btnShare.onclick = async() => {
  // 10.1. Share messages
  await liff.shareTargetPicker([
    {
      type: "flex",
      altText: "This message was shared by shareTargetPicker()",
      contents: {
        type: "bubble",
        hero: {
          type: "image",
          url: "https://vos.line-scdn.net/imgs/apis/ic_mini.png",
          aspectRatio: "1:1",
          size: "full"
        }
      }
    },
    {
      type: "flex",
      altText: "This message was shared by shareTargetPicker()",
      contents: {
        type: "bubble",
        hero: {
          type: "image",
          url: "https://sanookhome-lineminiapp.github.io/stackbliz/chatgpt-dance.jpg",
          aspectRatio: "1:1",
          size: "full"
        }
      }
    }
  ]);
}

btnScanCode.onclick = async() => {
  // 11.1. QR code reader
  const result = await liff.scanCodeV2();
  qrCode.append(result.value);
}

btnOpenWindow.onclick = () => {
  // 12.1. Open window external true ไป external browser  false อยู่ใน in app browser
  liff.openWindow({
    url: "https://sanookhome-lineminiapp.github.io/stackbliz/chatgpt-dance.jpg",
    external: false
  });
}

btnCloseWindow.onclick = () => {
  // 13.1. Close window
  liff.closeWindow();
}

btnShortcut.onclick = async() => {
  // 14.1. Add shortcut (Verified MINI App)
  await liff.createShortcutOnHomeScreen({
    url: `https://miniapp.line.me/${liffId}`
    /**
    The url can be
    + LIFF URL,
    + Permanent link,
    + The endpoint URL of the LINE MINI App,
    + URL that begins with the endpoint URL of the LINE MINI App
    */
  });
}

async function getFriendship() {
  // 15.1. Get friendship
  let msg = "You and our chatbot are friend";
  const friend = await liff.getFriendship();
  if (!friend.friendFlag) {
    msg = "<a href=\"https://line.me/R/ti/p/@BOT-ID\">Follow our chatbot now!</a>";
  }
  friendship.innerHTML = msg;
}

function getAuthentication() {
  // 16.1. Get authentication info
  accessToken.append(liff.getAccessToken());
  idToken.append(liff.getIDToken());
}

btnServiceMessage.onclick = async() => {
  // 17.1. Request Service Message API
}
