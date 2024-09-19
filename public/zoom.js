(function setRootFont() {
    var _self = window;
    _self.selfFontSize = undefined;
    _self.width = 750;
    _self.fontSize = 15;
    _self.widthProportion = function () {
        var p = document.documentElement.clientWidth / _self.width;
        return p;
    };

    _self.changePage = function () {
        var sUserAgent = navigator.userAgent.toLowerCase();
        var bIsIpad = sUserAgent.match(/ipad/i) == 'ipad';
        var bIsIphone = sUserAgent.match(/iphone os/i) == 'iphone os';
        var bIsMobile = sUserAgent.match(/mobile/i) == 'mobile';
        var bIsAndroid = sUserAgent.match(/android/i) == 'android';
        if (bIsIpad || bIsIphone || bIsMobile || bIsAndroid) {
            _self.width = 650;
        }
        else{
            _self.width = 1920;
        }
        var w = _self.widthProportion();
        var fontSize = 15;
        if (window.innerWidth < 900) {
            fontSize = 18;
        }
        _self.selfFontSize = w * fontSize;
        document.getElementsByTagName("html")[0].setAttribute("style",
            "font-size:" + _self.selfFontSize + "px");
    };
    _self.changePage();
    window.addEventListener('resize', function () {
        _self.changePage();
    }, false);
})();
