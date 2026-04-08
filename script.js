/* 1. 處理登入按鈕 */
// 登入狀態（全域變數），用來記錄使用者是否已登入
let isLoggedIn = false;

// 取得登入相關元素(有兩個)
// 抓「登入按鈕」
const loginBtn = document.getElementById("loginBtn");

// 抓「顯示訊息的區塊」（用來顯示成功或錯誤訊息）
const loginMessage = document.getElementById("loginMessage");

// 點擊登入按鈕時發生的事情
loginBtn.addEventListener("click", function () {

  // 取得帳號欄位的值(.value = 使用者輸入的內容)
  const account = document.getElementById("account").value;

  // 取得密碼
  const password = document.getElementById("password").value;
  
  // 取得手機
  const phone = document.getElementById("phone").value;


  // 檢查是否有空欄位(只要其中一個是空的代表輸入不完全)
  if (account === "" || password === "" || phone === "") {
    // 顯示錯誤訊息
    loginMessage.textContent = "請先完整輸入帳號、密碼、手機";

    // 設定訊息顏色
    loginMessage.style.color = "#da8080";

    return;

  }

  // 否則代表登入成功
  else{
    // 把登入狀態改成 true（代表已登入）
    isLoggedIn = true;
  
    // 顯示成功訊息
    loginMessage.textContent = "登入成功！現在可以領取優惠券";

    // 訊息改成綠色（成功提示）
    loginMessage.style.color = "#60b872";
    
  }

});

/* 2. 處理領取優惠券的按鈕 */
// 抓所有 class="claim-btn" 的按鈕（會是一個清單，總共有兩個）
const claimButtons = document.querySelectorAll(".claim-btn");

// 用 forEach 逐一處理每一個按鈕
claimButtons.forEach(function (button) {

  // 幫每一顆按鈕加上偵測點擊事件
  button.addEventListener("click", function () {

    // 取得這顆按鈕的 data-coupon 值(這樣之後成功領取優惠卷時會在顯示領取成功的視窗內用到)
    // 例如：VIP 折 1000 元
    const couponName = this.dataset.coupon;

    // 如果還沒登入（isLoggedIn = false）
    if (!isLoggedIn) {
      
      // 跳出提示視窗
      alert("請先登入，才能領取優惠券！");
      
      return;

    }

    else{
      // 否則顯示領取成功訊息 + 券名稱
      alert("恭喜你成功領取：" + couponName);

      // 把按鈕設為不可再點擊
      this.disabled = true;

      // 把按鈕文字改成「已領取」
      this.textContent = "已領取";

      // 按鈕變灰色（表示不能再使用）
      this.style.backgroundColor = "#999";

      // 滑鼠變成禁止符號
      this.style.cursor = "not-allowed";
    }
  });
});


/* 3. 處理搜尋功能的按鈕 */
// 抓搜尋按鈕
const searchBtn = document.getElementById("searchBtn");

// 抓搜尋輸入框
const searchInput = document.getElementById("searchInput");

// 偵測按下搜尋按鈕事件
searchBtn.addEventListener("click", function () {

  // 取得輸入的搜尋文字
  const keyword = searchInput.value;

  // 檢查是否有輸入(如果沒輸入，就提醒使用者要輸入內容)
  if (keyword === "") {
    alert("請輸入想搜尋的關鍵字");

  } 
  else {
    // 否則顯示輸入內容
    alert("你搜尋的關鍵字是：" + keyword);
  }
});