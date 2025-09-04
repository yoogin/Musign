// $(document).on('click', 'a[href="#"]', function(e){
//     e.preventDefault();
// })

// // svg길이 구하기
// $(function(){
//     $('.svgAni').find('path').each(function(i,path){
//         const length= path.getTotalLength();
//         // alert(length);
//         // console.log(length)
//     })
    
// });

// $(function() {
// 	$('.animate').scrolla({
// 		mobile: true, //모바일버전시 활성화
// 		once: false //스크롤시 딱 한번만 하고싶을땐 true
// 	});    
// }); 
$(document).on('click', 'a[href="#"]', function(e){
    e.preventDefault();
})

//svg길이구하기
$(function(){
    $('.svgAni').find('path').each(function(i, path){
     const length = path.getTotalLength();
     //alert(length );
     //console.log(length );
    })
});


//scrolla.js
$(function(){
    $('.animate').scrolla({
        mobile:true,
        once: false
    });
});

// menuWrap
$(function(){
    $('.menuOpen button.open').on('click', function(){
        $('.menuOpen .menuWrap').toggleClass('on');
    });
    $('.menuOpen .menuWrap .close').on('click', function(){
        $('.menuOpen .menuWrap').removeClass('on');
    });
});

$(window).on('scroll resize', function(){
    let scrollPos = $(document).scrollTop();
    // console.log(scrollPos)
    bgcolor();

    function bgcolor(){
        if(scrollPos > 1400){$('body').addClass('on')}
        else{$('body').removeClass('on')}
        if(scrollPos > 2700){$('body').addClass('on')}
    }
})