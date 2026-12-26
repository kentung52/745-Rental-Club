


;(function ($) {

	'use strict';


  
 // SCROLL TO TOP
  
  $(window).on('scroll', function () {
    if ($(window).scrollTop() > 70) {
        $('.backtop').addClass('reveal');
		$('.line-float').addClass('reveal');
    } else {
        $('.backtop').removeClass('reveal');
		$('.line-float').removeClass('reveal');
    }
});
 
	$('.portfolio-single-slider').slick({
		infinite: true,
		arrows: false,
		autoplay: true,
		autoplaySpeed: 2000

	});

	$('.clients-logo').slick({
		infinite: true,
		arrows: false,
		autoplay: true,
		slidesToShow: 6,
		slidesToScroll: 6,
		autoplaySpeed: 6000,
		responsive: [
		    {
		      breakpoint: 1024,
		      settings: {
		        slidesToShow:6,
		        slidesToScroll: 6,
		        infinite: true,
		        dots: true
		      }
		    },
		    {
		      breakpoint: 900,
		      settings: {
		        slidesToShow:4,
		        slidesToScroll: 4
		      }
		    },{
		      breakpoint: 600,
		      settings: {
		        slidesToShow: 4,
		        slidesToScroll: 4
		      }
		    },
		    {
		      breakpoint: 480,
		      settings: {
		        slidesToShow: 2,
		        slidesToScroll: 2
		      }
		    }
		  
  		]
	});

	$('.testimonial-wrap').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		infinite: true,
		dots: true,
		arrows: false,
		autoplay: true,
		vertical:true,
		verticalSwiping:true,
		autoplaySpeed: 6000,
		responsive: [
		    {
		      breakpoint: 1024,
		      settings: {
		        slidesToShow:1,
		        slidesToScroll: 1,
		        infinite: true,
		        dots: true
		      }
		    },
		    {
		      breakpoint: 900,
		      settings: {
		        slidesToShow: 1,
		        slidesToScroll: 1
		      }
		    },{
		      breakpoint: 600,
		      settings: {
		        slidesToShow: 1,
		        slidesToScroll: 1
		      }
		    },
		    {
		      breakpoint: 480,
		      settings: {
		        slidesToShow: 1,
		        slidesToScroll: 1
		      }
		    }
		  
  		]
	});

	$('.testimonial-wrap-2').slick({
		slidesToShow: 2,  //顯示數量
		slidesToScroll: 2,
		infinite: true,
		dots: true,
		arrows:false,
		autoplay: true,
		autoplaySpeed: 6000,
		responsive: [
		    {
		      breakpoint: 1024,
		      settings: {
		        slidesToShow:2,
		        slidesToScroll:2,
		        infinite: true,
		        dots: true
		      }
		    },
		    {
		      breakpoint: 900,
		      settings: {
		        slidesToShow: 1,
		        slidesToScroll: 1
		      }
		    },{
		      breakpoint: 600,
		      settings: {
		        slidesToShow: 1,
		        slidesToScroll: 1
		      }
		    },
		    {
		      breakpoint: 480,
		      settings: {
		        slidesToShow: 1,
		        slidesToScroll: 1
		      }
		    }
		  
  		]
	});

	$('.testimonial-wrap-3').slick({
		slidesToShow: 1,    //顯示數量
		slidesToScroll: 1,  //滑動數量
		infinite: true,
		dots: true,
		arrows:false,
		autoplay: true,
		autoplaySpeed: 3000,
		responsive: [
		    {
		      breakpoint: 1024,
		      settings: {
		        slidesToShow:1,
		        slidesToScroll:1,
		        infinite: true,
		        dots: true
		      }
		    },
		    {
		      breakpoint: 900,
		      settings: {
		        slidesToShow: 1,
		        slidesToScroll: 1
		      }
		    },{
		      breakpoint: 600,
		      settings: {
		        slidesToShow: 1,
		        slidesToScroll: 1
		      }
		    },
		    {
		      breakpoint: 480,
		      settings: {
		        slidesToShow: 1,
		        slidesToScroll: 1
		      }
		    }
		  
  		]
	});


	// var map;

	// function initialize() {
	// 	var mapOptions = {
	// 		zoom: 13,
	// 		center: new google.maps.LatLng(50.97797382271958, -114.107718560791)
	// 		// styles: style_array_here
	// 	};
	// 	map = new google.maps.Map(document.getElementById('map-canvas'), mapOptions);
	// }

	// var google_map_canvas = $('#map-canvas');

	// if (google_map_canvas.length) {
	// 	google.maps.event.addDomListener(window, 'load', initialize);
	// }

	// Counter

	$('.counter-stat span').counterUp({
	      delay: 10,
	      time: 1000
	  });

		
 // Shuffle js filter and masonry
  // Shuffle js filter and masonry
  var Shuffle = window.Shuffle;
  var jQuery = window.jQuery;

  var shuffleEl = document.querySelector('.shuffle-wrapper');
  if (shuffleEl && Shuffle) {
    var myShuffle = new Shuffle(shuffleEl, {
      itemSelector: '.shuffle-item',
      buffer: 1
    });

    jQuery('input[name="shuffle-filter"]').on('change', function (evt) {
      var input = evt.currentTarget;
      if (input.checked) {
        myShuffle.filter(input.value);
      }
    });
  }

})(jQuery);


//index scroll
function scrollToSection() {
	// 滾動到目標區塊
	location.href = '#consignment';

	// 取得目標區塊元素
	const targetSection = document.getElementById('consignment');
	
	// 加入閃爍效果
	targetSection.classList.add('flash-effect');
	
	// 在動畫結束後移除閃爍效果
	targetSection.addEventListener('animationend', function() {
		targetSection.classList.remove('flash-effect');
	}, { once: true }); // 確保只執行一次
}



function scrollToPost(postId) {
  const target = document.getElementById(postId);
  if (!target) return;

  const offset = window.matchMedia('(min-width: 992px)').matches ? 20 : 110;
  const y = target.getBoundingClientRect().top + window.pageYOffset - offset;

  window.scrollTo({ top: y, behavior: 'smooth' });

  // 閃爍（可重播）
  target.classList.remove('flash-effect');
  void target.offsetWidth;
  target.classList.add('flash-effect');
  target.addEventListener('animationend', function () {
    target.classList.remove('flash-effect');
  }, { once: true });
}


function normalizeTocTitle(raw) {
  if (!raw) return '';
  // 去掉多餘空白、換行
  let t = raw.replace(/\s+/g, ' ').trim();
  // 避免目錄太長（你可自行調整 26）
  const limit = 26;
  if (t.length > limit) t = t.slice(0, limit) + '…';
  return t;
}

function bindTocLinks(toc) {
  const links = toc.querySelectorAll('a');
  links.forEach(a => {
    a.addEventListener('click', function (e) {
      const targetId =
        a.getAttribute('data-target') ||
        (a.getAttribute('href') || '').replace('#', '');

      if (!targetId) return;

      e.preventDefault();
      scrollToPost(targetId);
      history.replaceState(null, '', `#${targetId}`);
    });
  });
}

function buildNewsToc() {
  const toc = document.getElementById('news-toc');
  const postsRoot = document.getElementById('news-posts');
  if (!toc || !postsRoot) return;

  // 你已經手打目錄：不重建，只綁定點擊行為
  if (toc.children.length > 0) {
    bindTocLinks(toc);
    return;
  }

  // 沒手打才自動生成
  const posts = postsRoot.querySelectorAll('.news-post[id]');
  if (!posts.length) return;

  toc.innerHTML = '';

  posts.forEach(post => {
    const h2 = post.querySelector('h2');
    const title = normalizeTocTitle(h2 ? h2.textContent : post.id);

    const li = document.createElement('li');
    li.className = 'mb-2';

    const a = document.createElement('a');
    a.href = `#${post.id}`;
    a.textContent = title;

    li.appendChild(a);
    toc.appendChild(li);
  });

  bindTocLinks(toc);
}

document.addEventListener('DOMContentLoaded', buildNewsToc);



(function () {
  const fab = document.getElementById('tocFab');
  const drawer = document.getElementById('tocDrawer');
  const backdrop = document.getElementById('tocBackdrop');
  const closeBtn = document.getElementById('tocClose');

  if (!fab || !drawer || !backdrop || !closeBtn) return;

  function openDrawer() {
    drawer.hidden = false;
    backdrop.hidden = false;
    requestAnimationFrame(() => drawer.classList.add('open'));
    fab.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    fab.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      drawer.hidden = true;
      backdrop.hidden = true;
    }, 220);
  }

  fab.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  // 點 TOC 後：平滑捲動 + 自動收起抽屜
  document.addEventListener('click', function (e) {
	const a = e.target.closest('a.toc-link');
	if (!a) return;

	// 只處理「手機抽屜」裡的 toc-link，桌機 sidebar 不要進來
	if (!a.closest('.news-toc-mobile')) return;

	const hash = a.getAttribute('href');
	if (!hash || !hash.startsWith('#')) return;

	e.preventDefault();

	const targetId = hash.slice(1);
	scrollToPost(targetId);

	if (!drawer.hidden) closeDrawer();
});


  // ESC 關閉
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
  });
})();







// 二手車交易平台篩選器與搜尋功能
// 最小 JS：切 Tab + 依目前 Tab 篩選/排序 + 計數 + 空狀態

(function () {
  const tabs = document.querySelectorAll('.car-tab');
  const panels = document.querySelectorAll('.car-panel');

  const q = document.getElementById('carSearch');
  const selBrand = document.getElementById('carBrand');
  const selTier = document.getElementById('carTier');
  const selType = document.getElementById('carType');
  const selMileage = document.getElementById('carMileage');
  const selSort = document.getElementById('carSort');

  function getActiveTab() {
    const active = document.querySelector('.car-tab.is-active');
    return active ? active.getAttribute('data-tab') : 'available';
  }

  function withinMileage(mileage, rule) {
    if (rule === 'all') return true;
    const m = parseInt(mileage, 10);
    if (!Number.isFinite(m)) return false;

    if (rule === '0-5000') return m >= 0 && m <= 5000;
    if (rule === '5000-20000') return m > 5000 && m <= 20000;
    if (rule === '20000+') return m > 20000;
    return true;
  }

  function parseDateKey(s) {
    // 期望 YYYY-MM-DD，解析失敗就回 0
    if (!s) return 0;
    const t = Date.parse(s);
    return Number.isFinite(t) ? t : 0;
  }

  function applyFilterAndSort() {
    const active = getActiveTab();
    const grid = document.getElementById('grid-' + active);
    if (!grid) return;

    const keyword = (q.value || '').trim().toLowerCase();
    const brand = selBrand ? selBrand.value : 'all';
    const tier = selTier ? selTier.value : 'all';
    const type = selType ? selType.value : 'all';
    const mileageRule = selMileage ? selMileage.value : 'all';
    const sortRule = selSort ? selSort.value : 'listed_desc';

    const items = Array.from(grid.querySelectorAll('.car-item'));

    // Filter
    let visible = 0;
    items.forEach(item => {
      const itemBrand = item.getAttribute('data-brand') || '';
      const itemTier = item.getAttribute('data-tier') || '';
      const itemType = item.getAttribute('data-type') || '';
      const itemMileage = item.getAttribute('data-mileage') || '';
      const keys = (item.getAttribute('data-keywords') || '').toLowerCase();

      const okKeyword = !keyword || keys.includes(keyword);
      const okBrand = (brand === 'all') || (itemBrand === brand);
      const okTier = (tier === 'all') || (itemTier === tier);
      const okType = (type === 'all') || (itemType === type);
      const okMileage = withinMileage(itemMileage, mileageRule);

      const show = okKeyword && okBrand && okTier && okType && okMileage;
      item.hidden = !show;
      if (show) visible++;
    });

    // Sort (only for available/sold)
    if (active !== 'wanted') {
      const shown = items.filter(x => !x.hidden);

      const toInt = (v, fallback = 0) => {
        const n = parseInt(v, 10);
        return Number.isFinite(n) ? n : fallback;
      };

      // ✅ 容錯：支援 YYYY-M-D / YYYY-MM-DD
      const toDateKey = (s) => {
        if (!s) return 0;
        const m = String(s).trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
        if (!m) return 0;
        const y = toInt(m[1], 0);
        const mo = toInt(m[2], 1);
        const d = toInt(m[3], 1);
        // 做成 YYYYMMDD 方便比較
        return y * 10000 + mo * 100 + d;
      };

      shown.sort((a, b) => {
        const aListed = toDateKey(a.getAttribute('data-listed'));
        const bListed = toDateKey(b.getAttribute('data-listed'));

        const aPrice = toInt(a.getAttribute('data-price'), 0);
        const bPrice = toInt(b.getAttribute('data-price'), 0);

        const aMileage = toInt(a.getAttribute('data-mileage'), 0);
        const bMileage = toInt(b.getAttribute('data-mileage'), 0);

        // ✅ 退回用 data-year（特別適合 sold 沒 listed）
        const aYear = toInt(a.getAttribute('data-year'), 0);
        const bYear = toInt(b.getAttribute('data-year'), 0);

        if (sortRule === 'price_asc') return aPrice - bPrice;
        if (sortRule === 'price_desc') return bPrice - aPrice;
        if (sortRule === 'mileage_asc') return aMileage - bMileage;

        // listed_desc：先比 listed，沒有就比 year，最後比 mileage
        if (bListed !== aListed) return bListed - aListed;
        if (bYear !== aYear) return bYear - aYear;
        return aMileage - bMileage;
      });

      shown.forEach(el => grid.appendChild(el));
    }


    // Empty state
    const empty = grid.querySelector('[data-empty="' + active + '"]');
    if (empty) empty.hidden = visible !== 0;

    // Update counts
    updateCounts();
  }

  function updateCounts() {
    const counts = { available: 0, sold: 0, wanted: 0 };

    document.querySelectorAll('.car-item').forEach(item => {
      const s = item.getAttribute('data-status');
      if (counts[s] !== undefined) counts[s]++;
    });

    document.querySelectorAll('[data-count]').forEach(el => {
      const key = el.getAttribute('data-count');
      el.textContent = counts[key] || 0;
    });
  }

  function switchTab(tabName) {
    tabs.forEach(t => {
      const on = t.getAttribute('data-tab') === tabName;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    panels.forEach(p => {
      const on = p.getAttribute('data-panel') === tabName;
      p.classList.toggle('is-active', on);
    });

    applyFilterAndSort();
  }

  // Events
  tabs.forEach(t => t.addEventListener('click', () => switchTab(t.getAttribute('data-tab'))));
  [q, selBrand, selTier, selType, selMileage, selSort].forEach(el => {
    if (!el) return;
    el.addEventListener('input', applyFilterAndSort);
    el.addEventListener('change', applyFilterAndSort);
  });

  // Init
  updateCounts();
  switchTab('available');
})();



(function(){
  const nav = document.getElementById('navbarmain');
  const btn = document.querySelector('.navbar-toggler');
  if(!nav || !btn) return;

  // 建立 backdrop
  const bd = document.createElement('div');
  bd.className = 'mnav-backdrop';
  document.body.appendChild(bd);

  function openState(isOpen){
    document.body.classList.toggle('mnav-open', isOpen);
    bd.classList.toggle('show', isOpen);
  }

  // 監聽 collapse 狀態（Bootstrap 4 事件）
  $(nav).on('shown.bs.collapse', function(){ openState(true); });
  $(nav).on('hidden.bs.collapse', function(){ openState(false); });

  // 點 backdrop 關閉
  bd.addEventListener('click', function(){
    $(nav).collapse('hide');
  });
})();




// 販售車輛詳情頁面圖片切換機制
//  ===== Minimal JS: Gallery ===== 

		(function () {
			const main = document.getElementById('galleryMain');
			const mainLink = document.getElementById('galleryMainLink');
			const thumbsWrap = document.getElementById('galleryThumbs');
			const thumbs = thumbsWrap ? Array.from(thumbsWrap.querySelectorAll('.car-thumb')) : [];
			const btnPrev = document.getElementById('btnPrev');
			const btnNext = document.getElementById('btnNext');

			if (!main || !thumbs.length) return;

			let idx = thumbs.findIndex(t => t.classList.contains('is-active'));
			if (idx < 0) idx = 0;

			function setActive(i) {
				idx = (i + thumbs.length) % thumbs.length;
				thumbs.forEach((t, k) => t.classList.toggle('is-active', k === idx));
				const url = thumbs[idx].getAttribute('data-full');
				if (url) {
					main.src = url;
					if (mainLink) mainLink.href = url;
				}
			}

			thumbs.forEach((t, i) => t.addEventListener('click', () => setActive(i)));
			if (btnPrev) btnPrev.addEventListener('click', () => setActive(idx - 1));
			if (btnNext) btnNext.addEventListener('click', () => setActive(idx + 1));
		})();


	// ===== Minimal JS: Refurb Slider ===== 

(function () {
  const root = document.getElementById('refurb');
  if (!root) return;

  const mainImg = document.getElementById('rfMainImg');
  const mainLink = document.getElementById('rfMainLink');
  const zoomBtn = document.getElementById('rfZoomBtn');

  const btnPrev = document.getElementById('rfPrev');
  const btnNext = document.getElementById('rfNext');

  const thumbsWrap = document.getElementById('rfThumbs');
  const thumbs = thumbsWrap ? Array.from(thumbsWrap.querySelectorAll('.rf-thumb')) : [];
  if (!thumbs.length) return;

  const elIdx = document.getElementById('rfIdx');
  const elTotal = document.getElementById('rfTotal');
  const elBar = document.getElementById('rfBar');
  const elStepLabel = document.getElementById('rfStepLabel');

  // 初始化 active index
  let idx = thumbs.findIndex(t => t.classList.contains('is-active'));
  if (idx < 0) idx = 0;

  // 總數
  if (elTotal) elTotal.textContent = String(thumbs.length);

  // 放大查看 -> 觸發主圖連結（給 lightbox 用）
  if (zoomBtn && mainLink) {
    zoomBtn.addEventListener('click', function (e) {
      e.preventDefault();
      mainLink.click();
    });
  }

  function setActive(i) {
    idx = (i + thumbs.length) % thumbs.length;

    thumbs.forEach((t, k) => t.classList.toggle('is-active', k === idx));

    const t = thumbs[idx];
    const full = t.getAttribute('data-full');
    const alt = t.getAttribute('data-alt');

    if (full && mainImg) {
      mainImg.src = full;
      if (alt) mainImg.alt = alt;
    }
    if (full && mainLink) {
      mainLink.href = full;
    }

    // Step / 進度更新
    const humanIdx = idx + 1;

    if (elIdx) elIdx.textContent = String(humanIdx);
    if (elStepLabel) elStepLabel.textContent = `Step ${humanIdx} / ${thumbs.length}`;
    if (elBar) elBar.style.width = `${Math.round((humanIdx / thumbs.length) * 100)}%`;

    // 自動把目前縮圖滑到中間
    // ✅ 只有「使用者操作」才捲縮圖
	if (shouldScroll) {
		t.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
	}
  }

  // 綁定縮圖
  thumbs.forEach((t, i) => t.addEventListener('click', () => setActive(i)));

  // 綁定左右鍵
  if (btnPrev) btnPrev.addEventListener('click', () => setActive(idx - 1));
  if (btnNext) btnNext.addEventListener('click', () => setActive(idx + 1));

  // 初次渲染（確保 Step/Bar 正確）
  setActive(idx, false);
})();


document.addEventListener('DOMContentLoaded', () => {
  // reveal
  const revealEls = document.querySelectorAll(
    '.dbx-reveal, .autumn-reveal'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // gallery slider
  const slides = document.querySelectorAll(
    '.dbx-gallery__slide, .autumn-gallery__slide'
  );

  const dots = document.querySelectorAll('#dbxGalleryDots button');
  const prevBtn = document.getElementById('dbxGalleryPrev');
  const nextBtn = document.getElementById('dbxGalleryNext');

  let currentSlide = 0;
  let sliderTimer = null;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
    });

    currentSlide = index;
  }

  function nextSlide() {
    if (!slides.length) return;
    showSlide((currentSlide + 1) % slides.length);
  }

  function prevSlide() {
    if (!slides.length) return;
    showSlide((currentSlide - 1 + slides.length) % slides.length);
  }

  function startSlider() {
    if (slides.length > 1) {
      sliderTimer = setInterval(nextSlide, 4800);
    }
  }

  function resetSlider() {
    if (sliderTimer) clearInterval(sliderTimer);
    startSlider();
  }

  if (slides.length) {
    showSlide(0);

    prevBtn?.addEventListener('click', () => {
      prevSlide();
      resetSlider();
    });

    nextBtn?.addEventListener('click', () => {
      nextSlide();
      resetSlider();
    });

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showSlide(index);
        resetSlider();
      });
    });

    startSlider();
  }
});




(function () {
  const dbxCars = {
    white: [
      {
        id: "w1",
        name: "Honda CB150R",
        pricePerDay: 1000,
        weekdayPrice: 700,
        insurance: { business: 300, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/white_car/cb150/1.jpg",
        link: "/car_introduce/white_motor/cb150r.html"
      },
      {
        id: "w2",
        name: "Honda CBR150R",
        pricePerDay: 1500,
        weekdayPrice: 1000,
        insurance: { business: 300, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/white_car/cbr150/1.jpg",
        link: "/car_introduce/white_motor/cbr150r.html"
      },
      {
        id: "w3",
        name: "Honda MSX125",
        pricePerDay: 1000,
        weekdayPrice: 700,
        insurance: { business: 300, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/white_car/msx125/1.jpg",
        link: "/car_introduce/white_motor/msx125.html"
      },
      {
        id: "w4",
        name: "Suzuki GSXR150 (小阿魯)",
        pricePerDay: 1000,
        weekdayPrice: 700,
        insurance: { business: 300, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/white_car/gsx-r150/1.jpg",
        link: "/car_introduce/white_motor/gsxr150.html"
      },
      {
        id: "w5",
        name: "Yamaha R15V4",
        pricePerDay: 1500,
        weekdayPrice: 1000,
        insurance: { business: 300, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/white_car/r15m/1.jpg",
        link: "/car_introduce/white_motor/r15v4.html"
      },
      {
        id: "w6",
        name: "Yamaha MT-15",
        pricePerDay: 1000,
        weekdayPrice: 700,
        insurance: { business: 300, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/white_car/mt15/1.jpg",
        link: "/car_introduce/white_motor/mt15.html"
      },
      {
        id: "w7",
        name: "Honda CBR250RR",
        pricePerDay: 2300,
        weekdayPrice: 1300,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/white_car/cbr250rr/1.jpg",
        link: "/car_introduce/white_motor/cbr250rr.html"
      },
      {
        id: "w8",
        name: "Suzuki Gixxer250SF",
        pricePerDay: 1500,
        weekdayPrice: 1000,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/white_car/Gixxer250SF/1.jpg",
        link: "/car_introduce/white_motor/gixxer250sf.html"
      },
      {
        id: "w9",
        name: "Husqvarna 黑箭 250",
        pricePerDay: 1500,
        weekdayPrice: 1000,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/white_car/黑鍵250/1.jpg",
        link: "/car_introduce/white_motor/husqvarna250.html"
      },
      {
        id: "w10",
        name: "Suzuki V-storm 250SX",
        pricePerDay: 1500,
        weekdayPrice: 1000,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/white_car/v-storm250/1.jpg",
        link: "/car_introduce/white_motor/v_storm250sx.html"
      }
    ],
    yellow: [
      {
        id: "y1",
        name: "Honda CB350",
        pricePerDay: 1800,
        weekdayPrice: 1000,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/yellow_car/cb350/1.jpg",
        link: "/car_introduce/yellow_motor/cb350.html"
      },
      {
        id: "y2",
        name: "Honda CBR500R",
        pricePerDay: 2400,
        weekdayPrice: 1300,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/yellow_car/cbr500r/1.jpg",
        link: "/car_introduce/yellow_motor/cbr500r.html"
      },
      {
        id: "y3",
        name: "Honda Rebel500S",
        pricePerDay: 2400,
        weekdayPrice: 1300,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/yellow_car/rebel500s/1.jpg",
        link: "/car_introduce/yellow_motor/rebel500.html"
      },
      {
        id: "y4",
        name: "Triumph Speed400",
        pricePerDay: 2400,
        weekdayPrice: 1300,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/yellow_car/speed400/1.jpg",
        link: "/car_introduce/yellow_motor/speed400.html"
      },
      { 
        id: "y5",
        name: "KTM Duke390 ADV",
        pricePerDay: 2400,
        weekdayPrice: 1300,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/yellow_car/duke390_adv/1.jpg",
        link: "/car_introduce/yellow_motor/duke390_adv.html"
      },
      {
        id: "y6",
        name: "Yamaha XMAX300",
        pricePerDay: 2400,
        weekdayPrice: 1300,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/yellow_car/xmax/1.jpg",
        link: "/car_introduce/yellow_motor/xmax.html"
      },
      {
        id: "y7",
        name: "Honda CB400",
        pricePerDay: 2900,
        weekdayPrice: 1500,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/yellow_car/cb400/1.jpg",
        link: "/car_introduce/yellow_motor/cb400.html"
      }
    ],
    red: [
      {
        id: "r1",
        name: "Honda CB650R E-Clutch",
        pricePerDay: 2900,
        weekdayPrice: 1500,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/cb650/1.jpg",
        link: "/car_introduce/red_motor/cb650r.html"
      },
      {
        id: "r2",
        name: "Honda CBR650R",
        pricePerDay: 2900,
        weekdayPrice: 1500,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/cbr650/1.jpg",
        link: "/car_introduce/red_motor/cbr650r.html"
      },
      {
        id: "r3",
        name: "Suzuki GSX-R1000R",
        pricePerDay: 3500,
        weekdayPrice: 1900,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/gsx1000/1.jpg",
        link: "/car_introduce/red_motor/gsx-r1000r.html"
      },
      {
        id: "r4",
        name: "Yamaha R6",
        pricePerDay: 3500,
        weekdayPrice: 1900,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/r6/1.jpg",
        link: "/car_introduce/red_motor/r6.html"
      },
      {
        id: "r5",
        name: "Yamaha R7",
        pricePerDay: 2900,
        weekdayPrice: 1500,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/r7/1.jpg",
        link: "/car_introduce/red_motor/r7.html"
      },
      {
        id: "r6",
        name: "Yamaha MT-09",
        pricePerDay: 3200,
        weekdayPrice: 1700,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/mt09/1.jpg",
        link: "/car_introduce/red_motor/mt09.html"
      },
      {
        id: "r7",
        name: "Triumph Street Triple 765R",
        pricePerDay: 3200,
        weekdayPrice: 1700,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/765/1.jpg",
        link: "/car_introduce/red_motor/street_triple765r.html"
      },
      {
        id: "r8",
        name: "Triumph Street Triple R",
        pricePerDay: 3200,
        weekdayPrice: 1700,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/speed_triple_1050/1.jpg",
        link: "/car_introduce/red_motor/speed_triple_r1050.html"
      },
      {
        id: "r9",
        name: "YAMAHA TMAX",
        pricePerDay: 2900,
        weekdayPrice: 1500,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/tmax/1.jpg",
        link: "/car_introduce/red_motor/tmax.html"
      },
      {
        id: "r10",
        name: "Triumph Trident 660",
        pricePerDay: 2900,
        weekdayPrice: 1500,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/trident660/1.jpg",
        link: "/car_introduce/red_motor/trident660.html"
      },
      {
        id: "r11",
        name: "Kawasaki Z900RS",
        pricePerDay: 3500,
        weekdayPrice: 1900,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/z900rs/1.jpg",
        link: "/car_introduce/red_motor/z900rs.html"
      },
      {
        id: "r12",
        name: "Kawasaki XSR900",
        pricePerDay: 3200,
        weekdayPrice: 1700,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/xsr900/1.jpg",
        link: "/car_introduce/red_motor/xsr900.html"
      },
      {
        id: "r13",
        name: "Honda CB1000R",
        pricePerDay: 3500,
        weekdayPrice: 1900,
        insurance: { business: 500, roadside: 500 },
        insuranceAvailable: { business: true, roadside: true },
        image: "/images/car_introduce/red_car/cb1000r/1.jpg",
        link: "/car_introduce/red_motor/cb1000r.html"
      },
    ],
    sports: [
      {
        id: "s1",
        name: "Mazda MX-5 RF",
        pricePerDay: 3800,
        insurance: { business: 500, roadside: 0 },
        insuranceAvailable: { business: true, roadside: false },
        image: "/images/car_introduce/mx5/6.jpg",
        link: "/car_introduce/mx5.html"
      }
    ]
  };

  const categoryText = {
    white: "白牌",
    yellow: "黃牌",
    red: "紅牌",
    sports: "跑車"
  };

  const els = {
    category: document.getElementById("dbxBudgetCategory"),
    model: document.getElementById("dbxBudgetModel"),
    campaignDays: document.getElementById("dbxCampaignBillingDays"),
    insuranceBusiness: document.getElementById("dbxInsuranceBusiness"),
    insuranceRoadside: document.getElementById("dbxInsuranceRoadside"),
    insuranceBusinessWrap: document.getElementById("dbxInsuranceBusinessWrap"),
    insuranceRoadsideWrap: document.getElementById("dbxInsuranceRoadsideWrap"),
    selectedModel: document.getElementById("dbxSelectedModel"),
    dailyPrice: document.getElementById("dbxDailyPrice"),
    daysText: document.getElementById("dbxDaysText"),
    rentalSubtotal: document.getElementById("dbxRentalSubtotal"),
    insuranceTotal: document.getElementById("dbxInsuranceTotal"),
    estimatedTotal: document.getElementById("dbxEstimatedTotal"),
    grandTotal: document.getElementById("dbxGrandTotal"),
    featured: document.getElementById("dbxFeaturedCar"),
    gearOptions: document.querySelectorAll(".gear-option"),
    gearTotal: document.getElementById("dbxGearTotal"),
    gearSelectWrap: document.getElementById("dbxGearSelectWrap"),
    dailyPriceLabel: document.getElementById("dbxDailyPriceLabel"),
    daysLabel: document.getElementById("dbxDaysLabel"),
    rentalSubtotalLabel: document.getElementById("dbxRentalSubtotalLabel"),
    carPreviewImage: document.getElementById("rtwBudgetCarImage"),
    carPreviewName: document.getElementById("rtwBudgetCarPhotoName")
  };

  if (!els.category || !els.model || !els.campaignDays) return;

  function formatPrice(value) {
    return "NT$ " + Number(value).toLocaleString("zh-TW");
  }

  function getCategoryCars() {
    return dbxCars[els.category.value] || [];
  }

  function populateModels() {
    const cars = getCategoryCars();
    els.model.innerHTML = cars.map((car) => {
      return `<option value="${car.id}">${car.name}</option>`;
    }).join("");
  }

  function syncCampaignOptions() {
  /* 只處理環島頁 */
  const isCirclePage = document.querySelector(".circle-page") !== null;
  if (!isCirclePage) return;

  const isSportsCar =
    els.category.value === "sports";

  const options = Array.from(els.campaignDays.options);

  let firstAvailableOption = null;
  let currentSelectionValid = false;

  options.forEach(function (option) {
    const vehicleType = option.dataset.vehicle;

    /* 沒有設定 vehicle 的 option 不處理 */
    if (!vehicleType) return;

    const shouldShow = isSportsCar ? vehicleType === "sports" : vehicleType === "motorcycle";

    option.hidden = !shouldShow;
    option.disabled = !shouldShow;

    if (shouldShow && !firstAvailableOption) {
      firstAvailableOption = option;
    }

    if (shouldShow && option.selected) {
      currentSelectionValid = true;
    }

  });

  /*
   * 例如原本選七日，
   * 接著切到 Mazda，
   * 七日已不合法，所以自動改成 Mazda 5 日方案。
   */
  if (!currentSelectionValid && firstAvailableOption) {
    options.forEach(function (option) {
      option.selected = false;
    });

    firstAvailableOption.selected = true;
  }
}

  function syncInsuranceAvailability(car) {
    if (!car || !car.insuranceAvailable) return;

    const businessAvailable = !!car.insuranceAvailable.business;
    const roadsideAvailable = !!car.insuranceAvailable.roadside;

    if (els.insuranceBusinessWrap) {
      els.insuranceBusinessWrap.style.display = businessAvailable ? "" : "none";
    }
    els.insuranceBusiness.disabled = !businessAvailable;
    if (!businessAvailable) {
      els.insuranceBusiness.checked = false;
    }

    if (els.insuranceRoadsideWrap) {
      els.insuranceRoadsideWrap.style.display = roadsideAvailable ? "" : "none";
    }
    els.insuranceRoadside.disabled = !roadsideAvailable;
    if (!roadsideAvailable) {
      els.insuranceRoadside.checked = false;
    }
  }

  function getSelectedCar() {
    const cars = getCategoryCars();
    return cars.find((car) => car.id === els.model.value) || cars[0] || null;
  }

  function getRoadsideInsuranceTotal(car, billingDays) {
    return Math.min(
      car.insurance.roadside * billingDays,
      1000
    );
  }

  function getRentalSubtotal(
  car,
  billingDays,
  priceMode
) {
  /* =========================
     武嶺方案
     24 小時 + 平日方案
     ========================= */
  if (priceMode === "wuling") {
    const weekdayPrice = Number(car.weekdayPrice);
    /*
     * 正常來說 Mazda 不可能進入這裡，
     * 因為 UI 已經把武嶺方案隱藏。
     */
    if (!Number.isFinite(weekdayPrice)) {
      console.error(`[Budget] ${car.name} 沒有設定 weekdayPrice`);     
      return car.pricePerDay * billingDays;
    }

    return (car.pricePerDay + weekdayPrice);
  }

  /* =========================
     一般活動方案
     保持原本算法
     ========================= */

  return (car.pricePerDay * billingDays);
}

  function updateFeatured(car, billingDays, insuranceSum, total) {
    if (!car) {
      els.featured.innerHTML = `
        <span class="dbx-budget__featuredLabel">車型資訊</span>
        <h4>目前沒有可用車型</h4>
        <p>請先確認該分類是否已有車型資料。</p>
        <a href="/introduce.html">查看所有車款</a>
      `;
      return;
    }

    const insuranceLines = [];

    const hasBusiness =
      els.insuranceBusiness.checked && car.insuranceAvailable.business;

    const hasRoadside =
      els.insuranceRoadside.checked && car.insuranceAvailable.roadside;

    if (hasBusiness) {
      insuranceLines.push(
        `免營業損失保險 ${formatPrice(car.insurance.business)} × ${billingDays} 天`
      );
    }

    if (hasRoadside) {
      const roadsideTotal =
        getRoadsideInsuranceTotal(car, billingDays);

      insuranceLines.push(
        `道路救援安心險 ${formatPrice(roadsideTotal)}（最高 ${formatPrice(1000)}）`
      );
    }

    if (hasBusiness && hasRoadside) {
      insuranceLines.push(`雙保險優惠折抵 -${formatPrice(100)}`);
    }

    els.featured.innerHTML = `
      <span class="dbx-budget__featuredLabel">車型資訊</span>
      <h4>${car.name}</h4>
      <p>
        ${
          els.campaignDays.options[els.campaignDays.selectedIndex].dataset.priceMode === "wuling"
            ? `${categoryText[els.category.value]} · 武嶺方案 · 24小時 + 平日`
            : `${categoryText[els.category.value]} · 每日租金 ${formatPrice(car.pricePerDay)} · 計費天數 ${billingDays} 天`
        }<br>
        ${insuranceLines.length ? insuranceLines.join(" <br> ") : "未加購保險"}<br>
        預估總額 ${formatPrice(total)}
      </p>
      <a href="${car.link}">查看這台車</a>
      <a href="https://liff.line.me/1645278921-kWRPP32q/?accountId=885wivoh">預約此車輛</a>
    `;
  }

  function updateBudget() {

    const selectedPlan = els.campaignDays.options[els.campaignDays.selectedIndex];

    if (!selectedPlan) return;

    /*
    * 環島頁使用 data-billing-days。
    * 其他舊活動頁仍可直接使用 option.value。
    */
    const billingDays = Number(selectedPlan.dataset.billingDays || selectedPlan.value);

    /*
    * 舊活動沒有 data-price-mode，
    * 就自動使用原本 daily 算法。
    */
    const priceMode = selectedPlan.dataset.priceMode || "daily";
    const car = getSelectedCar();
    if (!car) return;

    if (els.carPreviewImage) {
      if (car.image) {
        els.carPreviewImage.src = car.image;
        els.carPreviewImage.alt = `${car.name} 車輛照片`;
        els.carPreviewImage.classList.remove("is-empty");
      } else {
        els.carPreviewImage.removeAttribute("src");
        els.carPreviewImage.alt = "";

        els.carPreviewImage.classList.add("is-empty");
      }
    }

    if (els.carPreviewName) {

      els.carPreviewName.textContent = car.name;

    }

    syncInsuranceAvailability(car);

    const isSportsCar = els.category.value === "sports";

    if (els.gearSelectWrap) {
      els.gearSelectWrap.style.display = isSportsCar ? "none" : "";
    }

    if (isSportsCar) {
      els.gearOptions.forEach(function (item) {
        item.checked = false;
      });
    }

    const rentalSubtotal = getRentalSubtotal(car, billingDays, priceMode);

    let insuranceSum = 0;

    const hasBusiness =
      els.insuranceBusiness.checked && car.insuranceAvailable.business;

    const hasRoadside =
      els.insuranceRoadside.checked && car.insuranceAvailable.roadside;

    if (hasBusiness) {
      insuranceSum += car.insurance.business * billingDays;
    }

    if (hasRoadside) {
      insuranceSum += getRoadsideInsuranceTotal(car, billingDays);
    }

    /* 兩種保險同時加購，保險總額折抵 100 元 */
    let insuranceDiscount = 0;
    if (hasBusiness && hasRoadside) {
      insuranceDiscount = 100;
    }

    insuranceSum = Math.max(0, insuranceSum - insuranceDiscount);

    const gearDailySum = Array.from(els.gearOptions).reduce((sum, item) => {
      return item.checked ? sum + Number(item.dataset.price || 0) : sum;
    }, 0);

    const gearSum = gearDailySum * billingDays;

    const total = rentalSubtotal + insuranceSum + gearSum;

    els.selectedModel.textContent = car.name;
    if (priceMode === "wuling") {
      if (els.dailyPriceLabel) {
        els.dailyPriceLabel.textContent = "24小時 + 平日方案";
      }

      els.dailyPrice.textContent = `${formatPrice(car.pricePerDay)} + ${formatPrice(car.weekdayPrice)}`;

      if (els.daysLabel) {
        els.daysLabel.textContent = "方案計價方式";
      }

      els.daysText.textContent = "24小時 + 平日";

      if (els.rentalSubtotalLabel) {
        els.rentalSubtotalLabel.textContent = "租金小計（24小時 + 平日方案）";
      }

    } else {
      if (els.dailyPriceLabel) {
        els.dailyPriceLabel.textContent = "每日租金";
      }

      els.dailyPrice.textContent = formatPrice(car.pricePerDay);

      if (els.daysLabel) {
        els.daysLabel.textContent = "本次計費天數";
      }

      els.daysText.textContent = `${billingDays} 天`;


      if (els.rentalSubtotalLabel) {
        els.rentalSubtotalLabel.textContent = "租金小計（每日租金 × 計費天數）";
      }

    }
    els.rentalSubtotal.textContent = formatPrice(rentalSubtotal);
    els.insuranceTotal.textContent = formatPrice(insuranceSum);
    if (els.gearTotal) {
      els.gearTotal.textContent = formatPrice(gearSum);
    }
    els.estimatedTotal.textContent = formatPrice(total);
    els.grandTotal.textContent = formatPrice(total);

    updateFeatured(car, billingDays, insuranceSum, total);
  }

  els.category.addEventListener("change", function () {
    populateModels();
    syncCampaignOptions();
    updateBudget();
  });

  els.model.addEventListener("change", updateBudget);
  els.campaignDays.addEventListener("change", updateBudget);
  els.insuranceBusiness.addEventListener("change", updateBudget);
  els.insuranceRoadside.addEventListener("change", updateBudget);
  els.gearOptions.forEach(function (item) {
    item.addEventListener("change", updateBudget);
  });

  populateModels();
  syncCampaignOptions();
  updateBudget();
})();




// Home offer section reveal
(function () {
  const homeOfferSections = document.querySelectorAll('.js-hp-offer-reveal');
  if (!homeOfferSections.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.18
  });

  homeOfferSections.forEach(function (section) {
    observer.observe(section);
  });
})();






document.addEventListener('DOMContentLoaded', () => {
  const cnyPage = document.querySelector('.cny-page');
  if (!cnyPage) return;

  const sky = cnyPage.querySelector('.cny-sky');
  let particleLayer = document.getElementById('cnyParticleLayer');

  if (sky && !particleLayer) {
    particleLayer = document.createElement('div');
    particleLayer.className = 'cny-particle-layer';
    particleLayer.id = 'cnyParticleLayer';
    sky.appendChild(particleLayer);
  }

  if (particleLayer && !particleLayer.children.length) {
    const total = window.innerWidth <= 767 ? 10 : 18;

    const createPacket = () => {
      const packet = document.createElement('span');
      const width = 48 + Math.random() * 20;
      packet.className = 'cny-drop cny-drop--packet';
      packet.style.setProperty('--left', (Math.random() * 100).toFixed(2));
      packet.style.setProperty('--duration', `${(10 + Math.random() * 7).toFixed(2)}s`);
      packet.style.setProperty('--delay', `${(-Math.random() * 16).toFixed(2)}s`);
      packet.style.setProperty('--drift', `${(Math.random() * 180 - 90).toFixed(0)}px`);
      packet.style.setProperty('--spin', `${(Math.random() * 220 - 110).toFixed(0)}deg`);
      packet.style.setProperty('--w', `${width.toFixed(0)}px`);
      packet.style.setProperty('--h', `${(width * 1.26).toFixed(0)}px`);
      packet.innerHTML = '<span class="cny-packet__flap"></span><span class="cny-packet__seal">福</span><span class="cny-packet__line cny-packet__line--top"></span><span class="cny-packet__line cny-packet__line--bottom"></span>';
      return packet;
    };

    const createCoin = () => {
      const coin = document.createElement('span');
      const size = 28 + Math.random() * 18;
      coin.className = 'cny-drop cny-drop--coin';
      coin.style.setProperty('--left', (Math.random() * 100).toFixed(2));
      coin.style.setProperty('--duration', `${(8 + Math.random() * 6).toFixed(2)}s`);
      coin.style.setProperty('--delay', `${(-Math.random() * 14).toFixed(2)}s`);
      coin.style.setProperty('--drift', `${(Math.random() * 150 - 75).toFixed(0)}px`);
      coin.style.setProperty('--spin', `${(Math.random() * 260 - 130).toFixed(0)}deg`);
      coin.style.setProperty('--size', `${size.toFixed(0)}px`);
      coin.innerHTML = '<span class="cny-coin__inner">財</span>';
      return coin;
    };

    for (let i = 0; i < total; i++) {
      const node = i % 3 === 0 ? createCoin() : createPacket();
      particleLayer.appendChild(node);
    }
  }

  const festiveBoxes = cnyPage.querySelectorAll('.cny-festive-box');
  const firePositions = ['tr', 'br', 'tl', 'tr', 'br', 'tl'];
  const coupletPositions = ['bl', 'tl', 'br', 'bl', 'tl', 'br'];
  const coupletWords = ['迎春', '納福', '吉祥', '好運', '發財', '平安'];

  festiveBoxes.forEach((box, index) => {
    if (box.querySelector('.cny-box-accent')) return;

    const firecracker = document.createElement('span');
    firecracker.className = `cny-box-accent cny-box-accent--firecracker cny-box-accent--${firePositions[index % firePositions.length]}`;
    firecracker.setAttribute('aria-hidden', 'true');
    firecracker.innerHTML = '<span></span><span></span><span></span><span></span><i></i>';

    const couplet = document.createElement('span');
    couplet.className = `cny-box-accent cny-box-accent--couplet cny-box-accent--${coupletPositions[index % coupletPositions.length]}`;
    couplet.setAttribute('aria-hidden', 'true');
    couplet.textContent = coupletWords[index % coupletWords.length];

    box.appendChild(firecracker);
    box.appendChild(couplet);
  });
});