// في بداية الملف أضف
$(document).ready(function() {
    // تأجيل تنفيذ الكود حتى يكتمل تحميل الصفحة
    setTimeout(function() {
        initNavigation();
    }, 100);
});

function initNavigation() {
    var navLinks = $("a.nav-link, a.navbar-link");
    
    // إذا لم توجد روابط، توقف
    if (navLinks.length === 0) {
        console.warn("No navigation links found");
        return;
    }
    
    $(window).on("scroll", function() {
        var scrollPos = $(window).scrollTop() + 100; // إزاحة
        
        navLinks.each(function() {
            var link = $(this);
            var href = link.attr("href");
            
            // تجاهل الروابط التي ليست روابط تنقل داخلية
            if (!href || href.charAt(0) !== '#') return;
            
            // تجاهل الروابط التي تشير إلى "#" فقط
            if (href === "#") return;
            
            var target = $(href);
            
            // إذا كان العنصر الهدف موجوداً
            if (target.length > 0) {
                var targetTop = target.offset().top;
                var targetBottom = targetTop + target.outerHeight();
                
                if (scrollPos >= targetTop && scrollPos < targetBottom) {
                    // إزالة النشط من جميع الروابط
                    navLinks.removeClass("active");
                    // إضافة النشط للرابط الحالي
                    link.addClass("active");
                }
            }
        });
    });
    
    // تشغيل مرة أولى
    $(window).trigger("scroll");
}