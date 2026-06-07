$(".openbtn").click(function () {
    $(this).toggleClass('active');
});

$(function () {
    // メニューを開閉する関数
    function toggleMenu() {
        $('.header-nav-sp').toggleClass('open');
        $('.openbtn').toggleClass('open');
    }

    // ハンバーガーメニューボタンのクリックイベント
    $('.openbtn').on("click", function () {
        toggleMenu();
    });

    // メニュー内のリンクのクリックイベント
    $('.header-nav-sp .header-nav-sp-list a').on("click", function () {
        // スマートフォン表示時のみメニューを閉じる
        if ($(window).width() <= 767) {
            toggleMenu();
        }
    });

    // ウィンドウのリサイズイベント
    $(window).resize(function() {
        // 画面幅が768px以上になった場合、メニューを閉じる
        if ($(window).width() > 767) {
            $('.header-nav-sp').removeClass('open');
            $('.openbtn').removeClass('open');
        }
    });
});



new Splide(".splide",{
    type: "loop",
    perPage: 2,
    pagination: false,
    gap:'70px',
    padding:20,
    arrows: {
        prev: '.custom-arrow-prev',
        next: '.custom-arrow-next',
    },
    breakpoints: {
        767: {
            perPage: 1,
            gap:30,
            // padding:0,
        },
    },
}).mount();




//アコーディオンをクリックした時の動作
$('.faq-accordion-item-ttlinner').on('click', function() {
    var findElm = $(this).next(".faq-accordion-item-box");
    $(findElm).slideToggle();
    
    if($(this).hasClass('close')){
        $(this).removeClass('close');
        $(this).removeClass('open');  // openクラスも削除
    } else {
        $(this).addClass('close');
        $(this).addClass('open');  // openクラスを追加
    }
    
    // 他のアコーディオンを閉じる（オプション）
    $('.faq-accordion-item-ttlinner').not($(this)).removeClass('close open');
    $('.faq-accordion-item-ttlinner').not($(this)).next(".faq-accordion-item-box").slideUp();
});