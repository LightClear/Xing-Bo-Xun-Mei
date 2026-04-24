mergeInto(LibraryManager.library, {
    GetDeviceType_JS: function () {

        // 检测浏览器是否是手机端
        var isMobile =
            /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i
                .test(navigator.userAgent);

        if (isMobile) {
            return 2; // mobile
        } else {
            return 1; // pc
        }
    },

    Unity_WriteInfo: function(namePtr, rate) {

        // 从 wasm 取出字符串
        var name = UTF8ToString(namePtr);
        console.log("[JSlib] Unity_WriteInfo called name=", name, "rate=", rate);

        // 调用全局 HTML 里的函数
        if (typeof Unity_WriteInfo_JS === "function") {
            Unity_WriteInfo_JS(name, rate);
        } else {
            console.error("[JSlib] Unity_WriteInfo_JS not found!");
        }
    },

    GameQuit: function(type){
        // 转成 JS 数字
        type = Number(type);

        console.log("Unity 调用了 GameQuit，type=", type);

        // 调用网页端的 window.GameQuit
        if (typeof window.GameQuit === "function") {
            window.GameQuit(type);
        } else {
            console.warn("window.GameQuit 未定义");
        }
    },

    GameStart: function(){
        console.log("Unity 调用了 GameStart");

        // 调用网页端的 window.GameStart
        if (typeof window.GameStart === "function") {
            window.GameStart();
        } else {
            console.warn("window.GameStart 未定义");
        }
    }
});