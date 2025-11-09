
const messageIcon = document.getElementById("messageIcon");
const closeBtn = document.getElementById("closeBtn");
const chatbotSection = document.getElementById("chatbotSection");
const typeMessage = document.getElementById("typemessage");

// --------showchatbot----------
function showchatbot() {
  chatbotSection.style.display = "block";
  messageIcon.style.display = "none";
}
// ------------hidechatbot-----------
function hidechatbot() {
  chatbotSection.style.display = "none";
  messageIcon.style.display = "block";
}
// --------------input-value-change-to-this-function-working---------
function sendMessage() {
  // ------send-message-show----------------------
  const sendMessage = document.createElement("div");
  sendMessage.className = "sendMessage";
  sendMessage.innerHTML = `<p>${typeMessage.value}</p>`;
  chatbotSection.appendChild(sendMessage);
// --------------dotte-show-----------------
  const dottedContainer = document.createElement("div");
  dottedContainer.className = "dotted-container";
  dottedContainer.innerHTML = `<div class="dotte one-dotte"></div>
      <div class="dotte two-dotte"></div>
      <div class="dotte three-dotte"></div>`;
  chatbotSection.appendChild(dottedContainer);
 
  // -------------Reply-Message---------
  setTimeout(() => {
    if (typeMessage.value === "Hi" || typeMessage.value === "hi") {
      dottedContainer.style.display = "none";
      const replyMeassage = document.createElement("div");
      replyMeassage.className = "replyMeassage";
      replyMeassage.innerHTML = `<p>Hi this is Pravesh here, How may i help you?</p>`;
      chatbotSection.appendChild(replyMeassage);
    } else if (
      typeMessage.value === "Email" ||
      typeMessage.value === "email"
    ) {
      dottedContainer.style.display = "none";
      const replyMeassage = document.createElement("div");
      replyMeassage.className = "replyMeassage";
      replyMeassage.innerHTML = `<p>sutharpravesh26@gmail.com</p>`;
      chatbotSection.appendChild(replyMeassage);
    } else if (
      typeMessage.value === "Help" ||
      typeMessage.value === "help" ||
      typeMessage.value === "Contact" ||
      typeMessage.value === "contact"
    ) {
      dottedContainer.style.display = "none";
      const replyMeassage = document.createElement("div");
      replyMeassage.className = "replyMeassage";
      replyMeassage.innerHTML = `<p>Contact:7665272820</p>`;
      chatbotSection.appendChild(replyMeassage);
    } else {
      dottedContainer.style.display = "none";
      const replyMeassage = document.createElement("div");
      replyMeassage.className = "replyMeassage";
      replyMeassage.innerHTML = `<p>Not valide message</p>`;
      chatbotSection.appendChild(replyMeassage);
    }
    typeMessage.value = '';
  }, 1000);

}
