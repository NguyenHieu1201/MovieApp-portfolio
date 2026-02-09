// 1. DỮ LIỆU PHIM
const movies = [
    { title: "Spider-Man", year: 2021, genre: "Hành động", rating: 8.7, img: "images/TheAvengers_poster.jpg", desc: "Hành trình đa vũ trụ đầy kịch tính của Người Nhện." },
    { title: "Inception", year: 2010, genre: "Khoa học viễn tưởng", rating: 8.8, img: "images/Inception_poster.jpg", desc: "Kẻ đánh cắp ý tưởng xâm nhập vào giấc mơ của người khác." },
    { title: "The Dark Knight", year: 2008, genre: "Hành động", rating: 9.0, img: "images/TheDN_poster.jpg", desc: "Cuộc đối đầu huyền thoại giữa Batman và Joker." },
    { title: "Interstellar", year: 2014, genre: "Khoa học viễn tưởng", rating: 8.7, img: "images/Interstellar_poster.jpg", desc: "Chuyến du hành xuyên không gian để cứu lấy nhân loại." },
    { title: "The Hangover", year: 2009, genre: "Hài hước", rating: 7.7, img: "images/TheHangover_poster.jpg", desc: "Ba anh chàng thức dậy sau đêm tiệc độc thân và mất dấu chú rể." },
    { title: "Forrest Gump", year: 1994, genre: "Hài hước", rating: 8.8, img: "images/ForrestGump_poster.jpg", desc: "Cuộc đời kỳ diệu của một người đàn ông có chỉ số IQ thấp." },  
    { title: "Toy Story", year: 1995, genre: "Hoạt hình", rating: 8.3, img: "images/ToyStory_poster.jpg", desc: "Thế giới bí mật của những món đồ chơi khi con người vắng mặt." },
    { title: "Finding Nemo", year: 2003, genre: "Hoạt hình", rating: 8.2, img: "images/FindingNemo_poster.jpg", desc: "Hành trình vượt đại dương tìm con của chú cá hề Marlin." },
    { title: "The Shawshank Redemption", year: 1994, genre: "Tâm lý", rating: 9.3, img: "images/TheShawshankRedemption_poster.jpg", desc: "Tình bạn và hy vọng bên trong bức tường nhà tù khắc nghiệt." },
    { title: "The Godfather", year: 1972, genre: "Tâm lý", rating: 9.2, img: "images/TheGodfather_poster.jpg", desc: "Câu chuyện sử thi về đế chế tội phạm của gia đình Corleone." }, 
    { title: "The Conjuring", year: 2013, genre: "Kinh dị", rating: 7.5, img: "images/TheConjuring_poster.jpg", desc: "Các nhà trừ tà đối đầu với thực thể đen tối trong căn nhà cổ." },
    { title: "Get Out", year: 2017, genre: "Kinh dị", rating: 7.8, img: "images/GetOut_poster.jpg", desc: "Một chuyến thăm gia đình bạn gái đầy kinh hoàng và bí ẩn." },
    { title: "Mai", year: 2024, genre: "Tình cảm", rating: 7.5, img: "images/Mai_poster.webp", desc: "Câu chuyện về tình yêu và những nỗi đau không thể giãi bày." }
];

// 2. TRUY VẤN PHẦN TỬ (DOM)
const movieList = document.getElementById('movieList');
const searchInput = document.getElementById('searchInput');
const genreButtons = document.querySelectorAll('.genre-btn');
const themeToggle = document.getElementById('themeToggle');

// Phần tử Modal
const modal = document.getElementById('movieModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');

let currentGenre = "all";

// 3. LOGIC HIỂN THỊ
function displayMovies(data) {
    movieList.innerHTML = ""; 

    if (data.length === 0) {
        movieList.innerHTML = `<div class="no-results">Không tìm thấy phim bạn yêu cầu 🎬</div>`;
        return;
    }

    data.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <div class="rating-tag">⭐ ${movie.rating}</div>
            <img src="${movie.img}" alt="${movie.title}" onerror="this.src='https://via.placeholder.com/200x300?text=No+Poster'">
            <div class="movie-info">
                <h4>${movie.title}</h4>
                <div class="meta">${movie.year} • ${movie.genre}</div>
            </div>
        `;

        // Sự kiện click mở modal
        movieCard.addEventListener('click', () => openModal(movie));
        movieList.appendChild(movieCard);
    });
}

// 4. LOGIC MODAL
function openModal(movie) {
    modalBody.innerHTML = `
        <div class="modal-grid" style="display: flex; gap: 20px;">
            <img src="${movie.img}" style="width: 300px; border-radius: 10px;" onerror="this.src='https://via.placeholder.com/300x450?text=No+Poster'">
            <div class="modal-info-text">
                <h2 style="color: var(--primary); margin-top:0">${movie.title}</h2>
                <p><strong>Năm:</strong> ${movie.year} | <strong>Thể loại:</strong> ${movie.genre}</p>
                <p><strong>Đánh giá:</strong> ⭐ ${movie.rating}/10</p>
                <hr style="border: 0.5px solid #eee; margin: 15px 0;">
                <p style="line-height: 1.6;">${movie.desc}</p>
                <button class="genre-btn active" style="margin-top: 20px;">▶ Xem ngay</button>
            </div>
        </div>
    `;
    modal.style.display = "block";
    document.body.style.overflow = "hidden"; // Chặn cuộn trang
}

function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

// 5. XỬ LÝ LỌC & TÌM KIẾM
function handleFilter() {
    const searchText = searchInput.value.toLowerCase().trim();

    const filtered = movies.filter(movie => {
        const matchesName = movie.title.toLowerCase().includes(searchText);
        const matchesGenre = (currentGenre === "all" || movie.genre === currentGenre);
        return matchesName && matchesGenre;
    });

    displayMovies(filtered);
}

// 6. LẮNG NGHE SỰ KIỆN (EVENT LISTENERS)
searchInput.addEventListener('input', handleFilter);

genreButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.genre-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentGenre = btn.getAttribute('data-genre');
        handleFilter();
    });
});

themeToggle.addEventListener('change', () => {
    document.body.setAttribute('data-theme', themeToggle.checked ? 'dark' : 'light');
});

// Sự kiện đóng Modal
closeBtn.addEventListener('click', closeModal);
window.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

// 7. KHỞI TẠO
displayMovies(movies);