// 1. 잔을 클릭하면 술이 따라짐 (다시 클릭하면 비워짐)
$(".glass").on("click", function () {
  $(this).toggleClass("full");

  // 5잔을 모두 채우면 화면이 취한 것처럼 빨개짐 (하나라도 비우면 깸)
  if ($(".glass.full").length == 5) {
    $(".poster").addClass("drunk");
  } else {
    $(".poster").removeClass("drunk");
  }
});

// 2. 잔에 마우스를 올리면 그 잔의 이름이 진해지고 세부 종류가 나타남
$(".glass").on("mouseenter", function () {
  let i = $(".glass").index(this) + 1; // 몇 번째 잔인지 (1~5)
  $(".n" + i).addClass("on");
  $(".d" + i).addClass("on");
});
$(".glass").on("mouseleave", function () {
  $(".name").removeClass("on");
  $(".detail").removeClass("on");
});

// 3. 잔마다 기포 3개를 무작위로 만들기 (13주차 Math.random + for)
$(".bubbles").each(function () {
  for (let i = 0; i < 3; i++) {
    let size = 4 + Math.random() * 8;
    let $bubble = $("<span class='bubble'></span>");
    $bubble.css({
      width: size + "px",
      height: size + "px",
      left: 55 + Math.random() * 40 + "px",
      animationDuration: 3 + Math.random() * 3 + "s",
      animationDelay: -Math.random() * 6 + "s",
    });
    $(this).append($bubble);
  }
});
