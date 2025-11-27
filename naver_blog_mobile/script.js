document.addEventListener('DOMContentLoaded', () => {
    // Mock Data
    const featuredPosts = [
        {
            id: 1,
            title: "제주도 숨은 명소 베스트 5",
            author: "여행가이드",
            image: "https://images.unsplash.com/photo-1500835556837-99ac94a94552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 2,
            title: "집에서 만드는 호텔급 파스타 레시피",
            author: "요리왕",
            image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 3,
            title: "2024년 맥북 프로 리뷰: M3 칩의 성능",
            author: "테크리뷰어",
            image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
    ];

    const posts = [
        {
            id: 1,
            title: "가을 캠핑 준비물 체크리스트",
            desc: "선선한 가을 날씨에 떠나는 캠핑! 무엇을 챙겨야 할까요? 필수 장비부터 감성 소품까지 꼼꼼하게 정리했습니다.",
            author: "캠핑러",
            date: "1시간 전",
            likes: 120,
            image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 2,
            title: "서울 근교 드라이브 코스 추천",
            desc: "주말에 가볍게 다녀오기 좋은 서울 근교 드라이브 코스를 소개합니다. 예쁜 카페와 맛집 정보도 함께 확인하세요.",
            author: "드라이버",
            date: "3시간 전",
            likes: 85,
            image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 3,
            title: "아이폰 15 프로 카메라 기능 완벽 분석",
            desc: "새로워진 아이폰 15 프로의 카메라 기능을 상세하게 분석해봤습니다. 야간 모드와 줌 기능이 얼마나 좋아졌을까요?",
            author: "앱등이",
            date: "어제",
            likes: 230,
            image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 4,
            title: "직장인 점심 메뉴 추천: 강남역 맛집",
            desc: "매일 점심 뭐 먹을지 고민되시죠? 강남역 직장인들이 자주 가는 찐 맛집 리스트를 공개합니다.",
            author: "맛탐정",
            date: "2일 전",
            likes: 45,
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 5,
            title: "홈트레이닝 루틴: 하루 10분으로 뱃살 빼기",
            desc: "헬스장 갈 시간이 없다면 집에서 하루 10분만 투자하세요. 효과적인 복근 운동 루틴을 알려드립니다.",
            author: "헬창",
            date: "3일 전",
            likes: 310,
            image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        }
    ];

    // Render Featured Posts
    const carouselContainer = document.querySelector('.carousel-container');
    featuredPosts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'featured-card';
        card.innerHTML = `
            <img src="${post.image}" alt="${post.title}">
            <div class="featured-overlay">
                <div class="featured-title">${post.title}</div>
                <div class="featured-author">${post.author}</div>
            </div>
        `;
        carouselContainer.appendChild(card);
    });

    // Render Post List
    const postList = document.getElementById('post-list');
    
    function renderPosts(data) {
        data.forEach(post => {
            const postItem = document.createElement('div');
            postItem.className = 'post-item';
            postItem.innerHTML = `
                <div class="post-content">
                    <div>
                        <div class="post-title">${post.title}</div>
                        <div class="post-desc">${post.desc}</div>
                    </div>
                    <div class="post-meta">
                        <span>${post.author}</span>
                        <span>·</span>
                        <span>${post.date}</span>
                        <span>·</span>
                        <span><i class="fa-regular fa-heart"></i> ${post.likes}</span>
                    </div>
                </div>
                <div class="post-thumbnail">
                    <img src="${post.image}" alt="${post.title}">
                </div>
            `;
            postList.appendChild(postItem);
        });
    }

    renderPosts(posts);

    // Load More Button Interaction
    const loadMoreBtn = document.getElementById('load-more-btn');
    loadMoreBtn.addEventListener('click', () => {
        // Simulate loading more data
        loadMoreBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 로딩 중...';
        setTimeout(() => {
            renderPosts(posts); // Just re-render same posts for demo
            loadMoreBtn.innerHTML = '더보기 <i class="fa-solid fa-chevron-down"></i>';
        }, 1000);
    });

    // Category Nav Interaction
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
});
