const icon = (name, className = '') => `<svg class="icon ${className}" aria-hidden="true"><use href="#icon-${name}"/></svg>`;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
const todayKey = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};
const normalizeSearch = (value) => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const normalizeSelector = (value) => String(value).trim().replace(/\s+/g, ' ').replace(/\s*:\s*/g, ':');

const regions = [
  {
    id: 'meadow', name: 'Đồng cỏ Khởi đầu', short: 'Đồng cỏ', icon: 'leaf', island: '#aac79b', color: '#527a50', soft: '#e8f0df',
    tagline: 'Những lối mòn đầu tiên', description: 'Làm quen với selector thẻ, lớp, ID và nhóm selector.',
    challenges: [
      {
        id: 'basic-tag', prompt: 'Chọn tất cả các ngôi nhà trong làng.', answer: 'button', targets: ['house-a', 'house-b', 'house-c'],
        options: ['button', '.house', '#house-a', 'p'], hint: 'Tên thẻ HTML xuất hiện ngay trước dấu <, ví dụ <button>.', explanation: 'Selector thẻ button chọn mọi phần tử <button>. Đây là cách đơn giản để chọn theo loại phần tử.',
        html: '<div class="scene-village"><div><button class="house" id="house-a" data-match-label="button">Nhà A</button><span class="scene-name">nhà gỗ</span></div><div><button class="house" id="house-b" data-match-label="button">Nhà B</button><span class="scene-name">nhà gỗ</span></div><div><button class="house" id="house-c" data-match-label="button">Nhà C</button><span class="scene-name">nhà gỗ</span></div></div>',
        tree: '<div class="village">\n  ├─ button.house#house-a\n  ├─ button.house#house-b\n  └─ button.house#house-c'
      },
      {
        id: 'basic-class', prompt: 'Chọn những viên đá quý hiếm trong bụi cỏ.', answer: '.rare', targets: ['gem-a', 'gem-b'],
        options: ['.rare', 'gem', '#gem-a', '.stone'], hint: 'Lớp CSS được khai báo trong thuộc tính class và viết với dấu chấm.', explanation: '.rare chọn mọi phần tử có class="rare". Một class có thể dùng cho nhiều phần tử.',
        html: '<div class="scene-garden"><span class="stone" id="stone-a" data-match-label="stone">đá thường</span><button class="rare" id="gem-a" data-match-label=".rare">Pha lê</button><span class="stone" id="stone-b" data-match-label="stone">đá thường</span><button class="rare" id="gem-b" data-match-label=".rare">Ngọc</button></div>',
        tree: '<div class="garden">\n  ├─ span.stone#stone-a\n  ├─ button.rare#gem-a\n  ├─ span.stone#stone-b\n  └─ button.rare#gem-b'
      },
      {
        id: 'basic-id', prompt: 'Chỉ chọn ngọn hải đăng duy nhất.', answer: '#beacon', targets: ['beacon'],
        options: ['.beacon', '#beacon', 'div', '[id]'], hint: 'ID là định danh duy nhất và selector ID bắt đầu bằng dấu thăng.', explanation: '#beacon chọn đúng phần tử có id="beacon". Nên dùng ID khi bạn cần nhắm vào một phần tử duy nhất.',
        html: '<div class="scene-coast"><span class="wave">〰</span><div class="beacon" id="beacon" data-match-label="#beacon"><span></span><small>HẢI ĐĂNG</small></div><span class="wave">〰</span><span class="rock" id="rock-a">đá</span></div>',
        tree: '<div class="coast">\n  ├─ span.wave\n  ├─ div.beacon#beacon\n  ├─ span.wave\n  └─ span.rock#rock-a'
      },
      {
        id: 'basic-group', prompt: 'Chọn tất cả ngôi nhà và những viên đá quý hiếm.', answer: 'button, .rare', targets: ['home', 'treasure'],
        options: ['button.rare', 'button, .rare', '#home', '.village'], hint: 'Dùng dấu phẩy để ghép nhiều selector thành một danh sách.', explanation: 'button, .rare chọn tất cả <button> cùng tất cả phần tử có class rare. Dấu phẩy có nghĩa là “hoặc”.',
        html: '<div class="scene-camp"><button class="home" id="home" data-match-label="button">Lều trại</button><span class="supply" id="supply">lương thực</span><button class="rare" id="treasure" data-match-label=".rare">Rương vàng</button><span class="supply" id="rope">dây thừng</span></div>',
        tree: '<div class="camp">\n  ├─ button.home#home\n  ├─ span.supply#supply\n  ├─ button.rare#treasure\n  └─ span.supply#rope'
      }
    ]
  },
  {
    id: 'forest', name: 'Rừng Quan hệ', short: 'Rừng cây', icon: 'mountain', island: '#83ac88', color: '#477557', soft: '#e3eee1',
    tagline: 'Đọc mối liên hệ giữa các phần tử', description: 'Tìm đường qua selector con cháu, con trực tiếp và anh em.',
    challenges: [
      {
        id: 'combinator-descendant', prompt: 'Chọn mọi cây nằm bất kỳ đâu bên trong khu rừng.', answer: '.grove .tree', targets: ['tree-a', 'tree-b', 'tree-c'],
        options: ['.grove .tree', '.tree', '.grove > div', 'div .tree'], hint: 'Dấu cách nghĩa là phần tử bên phải nằm bên trong phần tử bên trái, không nhất thiết là con trực tiếp.', explanation: '.grove .tree chọn mọi .tree là hậu duệ của .grove, kể cả cây nằm sâu trong .nested.',
        html: '<div class="scene-forest"><div class="grove" id="grove"><span class="tree" id="tree-a" data-match-label=".grove .tree">Sồi</span><div class="nested"><span class="tree" id="tree-b" data-match-label=".grove .tree">Tùng</span><div><span class="tree" id="tree-c" data-match-label=".grove .tree">Bách</span></div></div></div><span class="tree" id="tree-outside">Cây ngoài</span></div>',
        tree: 'div.grove#grove\n  ├─ span.tree#tree-a\n  └─ div.nested\n      ├─ span.tree#tree-b\n      └─ div\n          └─ span.tree#tree-c\nspan.tree#tree-outside'
      },
      {
        id: 'combinator-child', prompt: 'Chỉ chọn những cây con trực tiếp của khu rừng.', answer: '.grove > .tree', targets: ['tree-a'],
        options: ['.grove .tree', '.grove > .tree', '.tree + .tree', '.grove'], hint: 'Dấu > yêu cầu phần tử phải là con trực tiếp, không nằm trong lớp trung gian.', explanation: '.grove > .tree chỉ chọn .tree trực tiếp là con của .grove. Cây trong .nested sẽ không được chọn.',
        html: '<div class="scene-forest"><div class="grove" id="grove"><span class="tree" id="tree-a" data-match-label=".grove > .tree">Sồi</span><div class="nested"><span class="tree" id="tree-b">Tùng lồng</span></div></div><span class="tree" id="tree-outside">Cây ngoài</span></div>',
        tree: 'div.grove#grove\n  ├─ span.tree#tree-a\n  └─ div.nested\n      └─ span.tree#tree-b\nspan.tree#tree-outside'
      },
      {
        id: 'combinator-adjacent', prompt: 'Chọn đoạn mô tả nằm ngay sau mỗi tiêu đề lối mòn.', answer: 'h3 + p', targets: ['route-a', 'route-b'],
        options: ['h3 + p', 'h3 ~ p', 'h3 p', '.trail p'], hint: 'Dấu + chọn phần tử anh em đứng liền kề ngay sau phần tử trước.', explanation: 'h3 + p chọn <p> đứng ngay sau <h3> trong cùng phần tử cha. Phần tử nằm giữa hai thẻ sẽ chặn quan hệ này.',
        html: '<div class="scene-trails"><div class="trail"><h3>Lối Sồi</h3><p id="route-a" data-match-label="h3 + p">Đường nhỏ</p><span class="distance">2 km</span></div><div class="trail"><h3>Lối Tùng</h3><p id="route-b" data-match-label="h3 + p">Đường mòn</p><span class="distance">3 km</span></div></div>',
        tree: 'div.trail\n  ├─ h3\n  ├─ p#route-a\n  └─ span.distance\ndiv.trail\n  ├─ h3\n  ├─ p#route-b\n  └─ span.distance'
      },
      {
        id: 'combinator-sibling', prompt: 'Chọn mọi đoạn mô tả đứng sau tiêu đề trong cùng một lối mòn.', answer: 'h3 ~ p', targets: ['route-a', 'route-note'],
        options: ['h3 + p', 'h3 ~ p', '.trail > h3', 'p + span'], hint: 'Dấu ~ chọn tất cả anh em phía sau, không yêu cầu đứng sát nhau.', explanation: 'h3 ~ p chọn mọi <p> là anh em phía sau <h3>, kể cả khi có <span> nằm giữa.',
        html: '<div class="scene-trails single"><div class="trail"><h3>Lối Mây</h3><p id="route-a" data-match-label="h3 ~ p">Đường nhỏ</p><span class="distance">Dốc nhẹ</span><p id="route-note" data-match-label="h3 ~ p">Mang theo nước</p></div></div>',
        tree: 'div.trail\n  ├─ h3\n  ├─ p#route-a\n  ├─ span.distance\n  └─ p#route-note'
      }
    ]
  },
  {
    id: 'canyon', name: 'Hẻm núi Thuộc tính', short: 'Hẻm núi', icon: 'gem', island: '#d7b48c', color: '#9b7048', soft: '#f4eadc',
    tagline: 'Lắng nghe dấu hiệu ẩn', description: 'Khám phá bảng mã bằng toán tử thuộc tính và giá trị.',
    challenges: [
      {
        id: 'attr-presence', prompt: 'Chọn mọi cột mốc có khai báo vai trò dữ liệu.', answer: '[data-role]', targets: ['guide', 'scout'],
        options: ['[data-role]', 'data-role', '.guide', '[role]'], hint: 'Chỉ cần tên thuộc tính trong ngoặc vuông khi bạn muốn kiểm tra sự tồn tại.', explanation: '[data-role] chọn mọi phần tử có thuộc tính data-role, bất kể giá trị là gì.',
        html: '<div class="scene-markers"><span class="marker" id="plain">Cột mốc</span><span class="marker" id="guide" data-role="guide" data-match-label="[data-role]">Hướng đạo</span><span class="marker" id="scout" data-role="scout" data-match-label="[data-role]">Trinh sát</span><span class="marker" id="plain-b">Cột mốc</span></div>',
        tree: 'span.marker#plain\nspan.marker#guide[data-role="guide"]\nspan.marker#scout[data-role="scout"]\nspan.marker#plain-b'
      },
      {
        id: 'attr-equals', prompt: 'Chọn đúng những người trinh sát.', answer: '[data-role="scout"]', targets: ['scout-a', 'scout-b'],
        options: ['[data-role^="scout"]', '[data-role="scout"]', '.scout', '[data-role]'], hint: 'Dấu = so sánh giá trị thuộc tính chính xác.', explanation: '[data-role="scout"] chỉ chọn phần tử có data-role bằng đúng scout.',
        html: '<div class="scene-team"><span id="guide" data-role="guide">Hướng đạo</span><span id="scout-a" data-role="scout" data-match-label="[data-role=scout]">Trinh sát A</span><span id="leader" data-role="leader">Đội trưởng</span><span id="scout-b" data-role="scout" data-match-label="[data-role=scout]">Trinh sát B</span></div>',
        tree: 'span#guide[data-role="guide"]\nspan#scout-a[data-role="scout"]\nspan#leader[data-role="leader"]\nspan#scout-b[data-role="scout"]'
      },
      {
        id: 'attr-ends', prompt: 'Chọn những tài liệu có đuôi tệp .pdf.', answer: 'a[href$=".pdf"]', targets: ['map-pdf', 'guide-pdf'],
        options: ['a[href*=".pdf"]', 'a[href$=".pdf"]', 'a[href^="pdf"]', '.pdf'], hint: 'Toán tử $= kiểm tra giá trị kết thúc bằng một chuỗi.', explanation: 'a[href$=".pdf"] chọn liên kết có href kết thúc bằng .pdf.',
        html: '<div class="scene-files"><a id="map-pdf" href="map.pdf" data-match-label="a[href$=.pdf]">Bản đồ.pdf</a><a id="notes" href="notes.html">Ghi chú</a><a id="guide-pdf" href="handbook.pdf" data-match-label="a[href$=.pdf]">Cẩm nang.pdf</a><a id="backup" href="map.pdf.bak">Bản sao</a></div>',
        tree: 'a#map-pdf[href="map.pdf"]\na#notes[href="notes.html"]\na#guide-pdf[href="handbook.pdf"]\na#backup[href="map.pdf.bak"]'
      },
      {
        id: 'attr-word', prompt: 'Chọn các di vật có class chứa từ đứng riêng “relic”.', answer: '[class~="relic"]', targets: ['relic-a', 'relic-b'],
        options: ['[class*="relic"]', '[class~="relic"]', '.relic', '[class|="relic"]'], hint: 'Toán tử ~= tìm một từ hoàn chỉnh trong danh sách cách nhau bởi khoảng trắng.', explanation: '[class~="relic"] chọn class có từ relic đứng riêng. Nó không chọn relic-map vì đó là một từ khác.',
        html: '<div class="scene-relics"><span class="relic ancient" id="relic-a" data-match-label="[class~=relic]">Chén bạc</span><span class="relic-map" id="map-piece">Mảnh bản đồ</span><span class="ancient relic" id="relic-b" data-match-label="[class~=relic]">Vòng đá</span><span class="modern" id="modern">Đồ hiện đại</span></div>',
        tree: 'span.relic.ancient#relic-a\nspan.relic-map#map-piece\nspan.ancient.relic#relic-b\nspan.modern#modern'
      }
    ]
  },
  {
    id: 'valley', name: 'Thung lũng Trạng thái', short: 'Thung lũng', icon: 'sparkles', island: '#b5a4ca', color: '#78638d', soft: '#eee7f3',
    tagline: 'Bắt nhịp với tương tác', description: 'Chọn phần tử theo vị trí, trạng thái và ô chọn.',
    challenges: [
      {
        id: 'pseudo-first', prompt: 'Chọn người dẫn đường đầu tiên trong đội.', answer: 'li:first-child', targets: ['leader'],
        options: ['li:first-child', 'li:last-child', 'li:nth-child(1)', '.leader'], hint: ':first-child chọn phần tử đầu tiên trong phần tử cha.', explanation: 'li:first-child chọn <li> là con đầu tiên. Ở đây cả li:nth-child(1) cũng cho kết quả tương đương.',
        html: '<ul class="scene-team"><li id="leader" data-match-label="li:first-child">An — Dẫn đường</li><li id="scout">Bình — Trinh sát</li><li id="healer">Chi — Y sĩ</li><li id="mapper">Dũng — Vẽ bản đồ</li></ul>',
        tree: 'ul.team\n  ├─ li#leader\n  ├─ li#scout\n  ├─ li#healer\n  └─ li#mapper'
      },
      {
        id: 'pseudo-last', prompt: 'Chọn người giữ hậu đội ở cuối danh sách.', answer: 'li:last-child', targets: ['mapper'],
        options: ['li:first-child', 'li:last-child', 'li:nth-child(4)', '#mapper'], hint: ':last-child chọn phần tử cuối cùng trong phần tử cha.', explanation: 'li:last-child chọn <li> cuối cùng. li:nth-child(4) cũng tương đương với danh sách bốn người này.',
        html: '<ul class="scene-team"><li id="leader">An — Dẫn đường</li><li id="scout">Bình — Trinh sát</li><li id="healer">Chi — Y sĩ</li><li id="mapper" data-match-label="li:last-child">Dũng — Hậu đội</li></ul>',
        tree: 'ul.team\n  ├─ li#leader\n  ├─ li#scout\n  ├─ li#healer\n  └─ li#mapper'
      },
      {
        id: 'pseudo-nth', prompt: 'Chọn thành viên thứ ba trong đội.', answer: 'li:nth-child(3)', targets: ['healer'],
        options: ['li:nth-child(3)', 'li:nth-child(2)', 'li:nth-child(odd)', 'li:nth-last-child(1)'], hint: ':nth-child(n) đếm vị trí của con trong cha, bắt đầu từ 1.', explanation: 'li:nth-child(3) chọn con thứ ba, tức là Chi — Y sĩ.',
        html: '<ul class="scene-team"><li id="leader">An — Dẫn đường</li><li id="scout">Bình — Trinh sát</li><li id="healer" data-match-label="li:nth-child(3)">Chi — Y sĩ</li><li id="mapper">Dũng — Vẽ bản đồ</li></ul>',
        tree: 'ul.team\n  ├─ li#leader\n  ├─ li#scout\n  ├─ li#healer\n  └─ li#mapper'
      },
      {
        id: 'pseudo-not', prompt: 'Chọn mọi lựa chọn chưa bị khóa.', answer: '.choice:not(.locked)', targets: ['river', 'cave'],
        options: ['.choice:not(.locked)', '.choice', ':not(.locked)', '.locked'], hint: ':not(.locked) loại trừ phần tử khớp với selector bên trong.', explanation: '.choice:not(.locked) chọn các .choice nhưng loại bỏ những cái cũng có class locked.',
        html: '<div class="scene-choices"><span class="choice" id="river" data-match-label=".choice:not(.locked)">Theo dòng sông</span><span class="choice locked" id="cliff">Leo vách đá</span><span class="choice" id="cave" data-match-label=".choice:not(.locked)">Khám phá hang</span></div>',
        tree: 'span.choice#river\nspan.choice.locked#cliff\nspan.choice#cave'
      }
    ]
  },
  {
    id: 'citadel', name: 'Thành trì Tương tác', short: 'Thành trì', icon: 'flag', island: '#c99380', color: '#975b4e', soft: '#f4e5e0',
    tagline: 'Thức tỉnh sức mạnh tương tác', description: 'Dùng hover, focus, checked và nth-child để tạo trải nghiệm sống.',
    challenges: [
      {
        id: 'state-hover', prompt: 'Selector nào đổi kiểu liên kết khi người chơi di chuyển chuột vào?', answer: 'a:hover', targets: [], custom: true,
        options: ['a:hover', 'a:focus', 'a::after', '.hover a'], hint: 'Trạng thái chuột đang nằm trên phần tử là hover.', explanation: 'a:hover khớp với liên kết trong lúc con trỏ chuột đang ở trên nó.',
        html: '<div class="scene-links"><a id="atlas-link" href="#map" data-match-label="a:hover">Mở bản đồ</a><a id="guide-link" href="#guide">Đọc cẩm nang</a><button id="camp-button">Dựng trại</button></div>',
        tree: 'a#atlas-link\na#guide-link\nbutton#camp-button'
      },
      {
        id: 'state-checked', prompt: 'Chọn nhãn nằm ngay sau ô vuông đang được chọn.', answer: 'input:checked + span', targets: ['easy-label', 'hard-label'],
        options: ['input:checked + span', 'input + span', 'span:checked', 'input:checked span'], hint: 'Kết hợp trạng thái :checked với quan hệ anh em liền kề +.', explanation: 'input:checked + span chọn nhãn ngay sau mỗi ô input đang ở trạng thái checked.',
        html: '<div class="scene-levels"><label><input id="easy" type="checkbox" checked><span id="easy-label" data-match-label="input:checked + span">Khám phá nhẹ</span></label><label><input id="normal" type="checkbox"><span id="normal-label">Thử thách vừa</span></label><label><input id="hard" type="checkbox" checked><span id="hard-label" data-match-label="input:checked + span">Chinh phục khó</span></label></div>',
        tree: 'label\n  ├─ input#easy[checked]\n  └─ span#easy-label\nlabel\n  ├─ input#normal\n  └─ span#normal-label\nlabel\n  ├─ input#hard[checked]\n  └─ span#hard-label'
      },
      {
        id: 'state-focus', prompt: 'Selector nào tô viền nút khi người chơi dùng bàn phím để chọn nút?', answer: 'button:focus', targets: [], custom: true,
        options: ['button:focus', 'button:hover', 'button:active', 'button::focus'], hint: 'Khi một phần tử nhận tiêu điểm bàn phím, nó ở trạng thái focus.', explanation: 'button:focus khớp khi nút đang nhận tiêu điểm, thường là sau khi nhấn Tab.',
        html: '<div class="scene-controls"><button id="start" data-match-label="button:focus">Bắt đầu</button><button id="pause">Tạm dừng</button><button id="save">Lưu hành trình</button></div>',
        tree: 'button#start\nbutton#pause\nbutton#save'
      },
      {
        id: 'state-even', prompt: 'Chọn các cột mốc ở vị trí chẵn.', answer: 'li:nth-child(2n)', targets: ['marker-2', 'marker-4'],
        options: ['li:nth-child(2n)', 'li:nth-child(odd)', 'li:nth-child(even + 1)', 'li:nth-child(2)'], hint: '2n biểu thị các số chẵn: 2, 4, 6...', explanation: 'li:nth-child(2n) chọn các con thứ 2, 4, 6... Bạn cũng có thể dùng even.',
        html: '<ul class="scene-markers"><li id="marker-1">Mốc 1</li><li id="marker-2" data-match-label="li:nth-child(2n)">Mốc 2</li><li id="marker-3">Mốc 3</li><li id="marker-4" data-match-label="li:nth-child(2n)">Mốc 4</li></ul>',
        tree: 'ul.markers\n  ├─ li#marker-1\n  ├─ li#marker-2\n  ├─ li#marker-3\n  └─ li#marker-4'
      }
    ]
  },
  {
    id: 'observatory', name: 'Đài quan sát Bí ẩn', short: 'Đài quan sát', icon: 'compass', island: '#91b9bc', color: '#477f83', soft: '#e2f0ee',
    tagline: 'Chạm tới lớp phép thuật cao cấp', description: 'Làm chủ pseudo-element, :is và :has để viết CSS tinh gọn.',
    challenges: [
      {
        id: 'advanced-letter', prompt: 'Selector nào định dạng ký tự đầu tiên của mỗi đoạn văn?', answer: 'p::first-letter', targets: [], custom: true,
        options: ['p::first-letter', 'p:first-letter', 'p::before', 'p:first-child'], hint: 'Pseudo-element định dạng một phần của phần tử và viết với hai dấu hai chấm.', explanation: 'p::first-letter chọn ký tự đầu tiên của mỗi đoạn văn, thường dùng để tạo chữ đầu kiểu drop cap.',
        html: '<div class="scene-manuscript"><p id="intro">Hành trình bắt đầu từ một lối mòn nhỏ.</p><p id="note">Mỗi selector mở ra một vùng đất mới.</p></div>',
        tree: 'p#intro\np#note'
      },
      {
        id: 'advanced-before', prompt: 'Selector nào chèn biểu tượng phía trước mỗi tiêu đề?', answer: 'h2::before', targets: [], custom: true,
        options: ['h2::before', 'h2:before', 'h2 + ::before', '::before h2'], hint: '::before tạo một phần tử giả ở phía trước nội dung của phần tử được chọn.', explanation: 'h2::before chèn nội dung trang trí hoặc biểu tượng vào đầu mỗi <h2>.',
        html: '<div class="scene-titles"><h2 id="title-map">Bản đồ hành trình</h2><h2 id="title-journal">Nhật ký khám phá</h2><p id="caption">Ghi chú cuối ngày</p></div>',
        tree: 'h2#title-map\nh2#title-journal\np#caption'
      },
      {
        id: 'advanced-is', prompt: 'Chọn các tiêu đề và phần tử đánh dấu .mark bằng một selector ngắn.', answer: ':is(h2, .mark)', targets: ['title', 'mark-a', 'mark-b'],
        options: [':is(h2, .mark)', 'h2 + .mark', ':where(h2 mark)', ':not(p)'], hint: ':is() khớp với bất kỳ selector nào trong danh sách.', explanation: ':is(h2, .mark) chọn h2 hoặc .mark. Nó giúp gom nhóm selector mà không làm tăng độ ưu tiên bằng danh sách selector có độ ưu tiên cao nhất.',
        html: '<div class="scene-notes"><p id="note">Đoạn ghi chú</p><h2 id="title" data-match-label=":is(h2,.mark)">Chương I</h2><span class="mark" id="mark-a" data-match-label=":is(h2,.mark)">Quan trọng</span><span class="mark" id="mark-b" data-match-label=":is(h2,.mark)">Bí ẩn</span><p id="footer">Kết thúc</p></div>',
        tree: 'p#note\nh2#title\nspan.mark#mark-a\nspan.mark#mark-b\np#footer'
      },
      {
        id: 'advanced-has', prompt: 'Chọn những tấm bản đồ có .mark là con trực tiếp.', answer: '.card:has(> .mark)', targets: ['card-a', 'card-b'],
        options: ['.card:has(> .mark)', '.card .mark', '.card > .mark', ':has(.mark)'], hint: ':has(> .mark) kiểm tra phần tử con trực tiếp bên trong .card.', explanation: '.card:has(> .mark) chọn .card có ít nhất một .mark là con trực tiếp. Tấm thứ ba có .mark nằm trong .detail nên không khớp.',
        html: '<div class="scene-cards"><div class="card" id="card-a" data-match-label=".card:has(>.mark)">Bản đồ A<span class="mark">★</span></div><div class="card" id="card-b" data-match-label=".card:has(>.mark)">Bản đồ B<span class="mark">◆</span></div><div class="card" id="card-c"><div class="detail">Ghi chú<span class="mark">·</span></div></div></div>',
        tree: 'div.card#card-a\n  └─ span.mark\ndiv.card#card-b\n  └─ span.mark\ndiv.card#card-c\n  └─ div.detail\n      └─ span.mark'
      }
    ]
  }
];

const islandBase = (grass, shade) => `
  <ellipse cx="60" cy="77" rx="48" ry="10" fill="#63958b" opacity=".18"/>
  <path d="M8 67q4-13 19-15 11-25 35-22 26-6 40 18 18 3 14 20-8 14-35 15-38 2-61-3-10-5-12-13Z" fill="#eed8a5" stroke="#fff6db" stroke-width="3"/>
  <path d="M15 59q10-12 24-10 9-20 28-16 22-4 32 14 15 3 10 15-13 11-42 10-31 1-47-5-8-3-5-8Z" fill="${grass}"/>
  <path d="M22 65q31 8 73-2" fill="none" stroke="${shade}" stroke-width="2" opacity=".28"/>
`;

const islandArtworks = [
  `${islandBase('#a9c88e', '#71975f')}
    <path d="M18 52q18-17 35-4t48-2v19H18Z" fill="#bed59d"/>
    <path d="M50 69q-2-13 11-19t9-14" fill="none" stroke="#f6e4b6" stroke-width="5" stroke-linecap="round"/>
    <path d="M37 50q10-8 20 0" fill="none" stroke="#8fb8b1" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(56 34)"><rect x="-9" y="0" width="18" height="15" rx="1" fill="#f1ddb2" stroke="#bfa474"/><path d="m-13 1 13-12L13 1Z" fill="#c97d59" stroke="#a96043"/><rect x="-2" y="7" width="5" height="8" fill="#83966e"/></g>
    <g fill="#6f9a68"><circle cx="28" cy="44" r="8"/><circle cx="22" cy="49" r="6"/><circle cx="88" cy="48" r="9"/><circle cx="95" cy="51" r="6"/></g>
    <g fill="#8b6f4d"><rect x="27" y="49" width="2" height="8"/><rect x="89" y="54" width="2" height="7"/></g>
    <g fill="#fff3c4"><circle cx="40" cy="61" r="1.6"/><circle cx="45" cy="64" r="1.3"/><circle cx="76" cy="60" r="1.5"/></g>`,
  `${islandBase('#79a77c', '#4f7f5c')}
    <path d="M18 50q18-12 34-2t49-4v20H18Z" fill="#93b98a"/>
    <path d="M44 69q-4-13 10-18t14-15" fill="none" stroke="#8fc3c1" stroke-width="6" stroke-linecap="round"/>
    <g fill="#467957"><path d="m24 53 8-22 8 22Z"/><path d="m39 57 9-27 9 27Z"/><path d="m74 55 8-24 8 24Z"/><path d="m89 58 7-20 7 20Z"/></g>
    <g fill="#5f8f63"><path d="m28 49 4-13 4 13Z"/><path d="m45 52 5-16 5 16Z"/><path d="m78 50 5-15 5 15Z"/></g>
    <g stroke="#8a6d4b" stroke-width="2"><path d="M32 54v8M48 58v6M82 56v7M96 59v5"/></g>
    <path d="M50 53h19v4H50Z" fill="#c69c68" stroke="#96724d"/><path d="M52 53v9M67 53v9" stroke="#96724d"/>`,
  `${islandBase('#d4b083', '#a67c53')}
    <path d="M17 56 30 32l17 7 8 20Z" fill="#c88d64"/><path d="m30 32 7 7 10 0 8-7-9-8-13 1Z" fill="#e0aa78"/>
    <path d="m49 61 14-31 18 5 9 27Z" fill="#b97855"/><path d="m63 30 9 9 9-4 5-5-13-4Z" fill="#daa071"/>
    <path d="M74 62 89 39l14 7v20H74Z" fill="#d29a6d"/><path d="m89 39 7 7 7 0 5-7-9-5Z" fill="#e7b785"/>
    <path d="M38 69q8-13 20-9t23-2" fill="none" stroke="#f1d5a3" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(42 57)"><path d="m0-9 7 5-2 9H-5l-2-9Z" fill="#77b8ad" stroke="#4f8e84"/><path d="m-4 5 4-9 4 9" fill="none" stroke="#b9e0d3"/></g>
    <g transform="translate(81 60)"><path d="m0-8 6 4-1 8H-5l-1-8Z" fill="#86c2b4" stroke="#4f8e84"/></g>`,
  `${islandBase('#a99bbd', '#796b94')}
    <path d="m15 57 24-33 18 20 13-11 32 27Z" fill="#9181aa"/><path d="m39 24 8 15-8-4-7 5Z" fill="#f5edf5"/><path d="m70 33 7 12-7-3-6 5Z" fill="#f5edf5"/>
    <path d="M44 68q2-15 14-19t6-15" fill="none" stroke="#b9d9d7" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(30 57)"><path d="m0-15 8 7-2 14H-6l-2-14Z" fill="#8ed0c7" stroke="#5e9f9a"/><path d="m0-15 1 21M-6-8l12 0" stroke="#d4f0e8" fill="none"/></g>
    <g transform="translate(84 57)"><path d="m0-13 7 6-1 12H-6l-1-12Z" fill="#9bd7cf" stroke="#5e9f9a"/><path d="m0-13 1 18" stroke="#e0f5ed"/></g>
    <g fill="#e8dcf4"><circle cx="22" cy="34" r="1.5"/><circle cx="94" cy="31" r="1.3"/><circle cx="77" cy="20" r="1"/></g>`,
  `${islandBase('#8fac82', '#5f7f59')}
    <path d="M17 54q19-14 38-2t46-5v18H17Z" fill="#a6bc8e"/>
    <path d="M37 68q3-14 22-17" fill="none" stroke="#ead2a0" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(59 31)"><rect x="-21" y="4" width="42" height="28" rx="2" fill="#d8c9a9" stroke="#9b927a"/><rect x="-27" y="-3" width="12" height="35" rx="1" fill="#e6d7b7" stroke="#9b927a"/><rect x="15" y="-3" width="12" height="35" rx="1" fill="#e6d7b7" stroke="#9b927a"/><path d="M-27 3v-7h4v4h4v-4h4v7M15 3v-7h4v4h4v-4h4v7" fill="#d8c9a9" stroke="#9b927a"/><path d="M-4 32V17a4 4 0 0 1 8 0v15" fill="#7c8d72"/><path d="M-21-7v-12l10 4-10 4M21-7v-12l10 4-10 4" fill="#cf815a" stroke="#a86345"/></g>
    <g fill="#6f936c"><circle cx="25" cy="51" r="7"/><circle cx="91" cy="54" r="8"/></g><g stroke="#8a6d4d" stroke-width="2"><path d="M25 56v7M91 60v5"/></g>`,
  `${islandBase('#8eb5a1', '#587f70')}
    <path d="M16 55q23-15 42-4t44-5v19H16Z" fill="#a6c4aa"/>
    <path d="M37 68q6-15 23-18" fill="none" stroke="#ead7aa" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(64 35)"><path d="M-17 25V7a17 17 0 0 1 34 0v18Z" fill="#e8dfc5" stroke="#9eaa97"/><path d="M-22 25h44v5h-44Z" fill="#c5b996" stroke="#9eaa97"/><rect x="-4" y="15" width="8" height="15" fill="#718d7e"/><path d="M-11 7h22" stroke="#a6b7a7"/><path d="M17 11 30-2" stroke="#6d7f73" stroke-width="3"/><circle cx="31" cy="-3" r="4" fill="#d7b56f" stroke="#8b7d5f"/></g>
    <g fill="#f5d98b"><path d="m23 26 1.6 4.4L29 32l-4.4 1.6L23 38l-1.6-4.4L17 32l4.4-1.6Z"/><path d="m93 24 1.2 3.3L98 29l-3.8 1.2L93 34l-1.2-3.8L88 29l3.8-1.7Z"/><circle cx="88" cy="39" r="1.4"/></g>
    <path d="M23 54q7-8 14 0M84 57q7-8 14 0" fill="none" stroke="#d3e6dc" stroke-width="2" stroke-linecap="round"/>`
];

const docs = [
  { category: 'Cơ bản', name: 'Universal selector', syntax: '*', description: 'Chọn tất cả phần tử. Thường dùng trong CSS reset; nên dùng tiết chế vì ảnh hưởng rộng.', example: '* { box-sizing: border-box; }' },
  { category: 'Cơ bản', name: 'Type selector', syntax: 'p', description: 'Chọn mọi phần tử cùng tên thẻ HTML.', example: 'p { line-height: 1.6; }' },
  { category: 'Cơ bản', name: 'Class selector', syntax: '.card', description: 'Chọn mọi phần tử có class tương ứng. Một class có thể xuất hiện nhiều lần.', example: '.card { padding: 16px; }' },
  { category: 'Cơ bản', name: 'ID selector', syntax: '#hero', description: 'Chọn phần tử có ID duy nhất. Độ ưu tiên cao nên hạn chế cho mục đích đặc biệt.', example: '#hero { min-height: 80vh; }' },
  { category: 'Cơ bản', name: 'Selector list', syntax: 'h2, .mark', description: 'Ghép nhiều selector bằng dấu phẩy; áp dụng cùng một khối khai báo.', example: 'h2, h3, .mark { color: green; }' },
  { category: 'Kết hợp', name: 'Descendant', syntax: '.menu a', description: 'Chọn phần tử bên phải nằm ở bất kỳ cấp nào bên trong phần tử bên trái.', example: '.menu a { color: inherit; }' },
  { category: 'Kết hợp', name: 'Child', syntax: 'ul > li', description: 'Chỉ chọn con trực tiếp của phần tử cha.', example: 'ul > li { list-style: none; }' },
  { category: 'Kết hợp', name: 'Adjacent sibling', syntax: 'h2 + p', description: 'Chọn phần tử anh em đứng liền kề ngay sau phần tử trước.', example: 'h2 + p { margin-top: 8px; }' },
  { category: 'Kết hợp', name: 'General sibling', syntax: 'h2 ~ p', description: 'Chọn mọi phần tử anh em phía sau, không yêu cầu liền kề.', example: 'h2 ~ p { color: gray; }' },
  { category: 'Thuộc tính', name: 'Có thuộc tính', syntax: '[data-role]', description: 'Chọn phần tử có thuộc tính, bất kể giá trị.', example: '[aria-current] { font-weight: bold; }' },
  { category: 'Thuộc tính', name: 'Bằng chính xác', syntax: '[type="text"]', description: 'So sánh giá trị thuộc tính bằng đúng chuỗi đã cho.', example: 'input[type="text"] { border: 1px solid; }' },
  { category: 'Thuộc tính', name: 'Bắt đầu bằng', syntax: '[href^="https://"]', description: 'Chọn giá trị bắt đầu bằng chuỗi chỉ định.', example: 'a[href^="https://"] { ... }' },
  { category: 'Thuộc tính', name: 'Kết thúc bằng', syntax: '[href$=".pdf"]', description: 'Chọn giá trị kết thúc bằng chuỗi chỉ định.', example: 'a[href$=".pdf"]::after { content: "PDF"; }' },
  { category: 'Thuộc tính', name: 'Chứa chuỗi', syntax: '[class*="icon-"]', description: 'Chọn khi giá trị chứa chuỗi chỉ định ở bất kỳ vị trí nào.', example: '[class*="icon-"] { display: inline-flex; }' },
  { category: 'Thuộc tính', name: 'Chứa từ', syntax: '[class~="active"]', description: 'Chọn khi danh sách từ cách nhau bởi khoảng trắng có đúng từ chỉ định.', example: '[class~="active"] { background: green; }' },
  { category: 'Thuộc tính', name: 'Tiền tố ngôn ngữ', syntax: '[lang|="vi"]', description: 'Chọn giá trị bằng vi hoặc bắt đầu bằng vi-.', example: '[lang|="vi"] { font-family: ...; }' },
  { category: 'Thuộc tính', name: 'Không phân biệt hoa thường', syntax: '[type="text" i]', description: 'Thêm i vào cuối để so sánh giá trị không phân biệt chữ hoa chữ thường.', example: '[data-status="success" i] { ... }', advanced: true },
  { category: 'Pseudo-class', name: 'Hover', syntax: 'a:hover', description: 'Khớp khi con trỏ chuột đang nằm trên phần tử.', example: 'a:hover { text-decoration: underline; }' },
  { category: 'Pseudo-class', name: 'Focus', syntax: 'button:focus', description: 'Khớp khi phần tử đang nhận tiêu điểm, chẳng hạn qua phím Tab.', example: 'button:focus-visible { outline: 2px solid; }' },
  { category: 'Pseudo-class', name: 'Checked', syntax: 'input:checked', description: 'Khớp checkbox hoặc radio đang được chọn.', example: 'input:checked + span { color: green; }' },
  { category: 'Pseudo-class', name: 'Disabled', syntax: 'button:disabled', description: 'Khớp nút hoặc điều khiển đang bị vô hiệu hóa.', example: 'button:disabled { opacity: .5; }' },
  { category: 'Pseudo-class', name: 'First child', syntax: 'li:first-child', description: 'Chọn phần tử là con đầu tiên của cha.', example: 'li:first-child { border-top: 0; }' },
  { category: 'Pseudo-class', name: 'Last child', syntax: 'li:last-child', description: 'Chọn phần tử là con cuối cùng của cha.', example: 'li:last-child { margin-bottom: 0; }' },
  { category: 'Pseudo-class', name: 'Nth child', syntax: 'li:nth-child(2n)', description: 'Chọn con theo công thức vị trí: số, odd, even hoặc an + b.', example: 'tr:nth-child(odd) { background: #f5f5f5; }' },
  { category: 'Pseudo-class', name: 'Nth of type', syntax: 'p:nth-of-type(2)', description: 'Đếm vị trí chỉ trong các phần tử cùng loại thẻ.', example: 'p:nth-of-type(2)::first-line { ... }' },
  { category: 'Pseudo-class', name: 'Not', syntax: ':not(.locked)', description: 'Loại trừ các phần tử khớp selector bên trong.', example: 'button:not(:disabled) { cursor: pointer; }' },
  { category: 'Pseudo-class', name: 'Is', syntax: ':is(h2, .mark)', description: 'Khớp bất kỳ selector nào trong danh sách và lấy độ ưu tiên cao nhất.', example: ':is(h1, h2, h3) { line-height: 1.2; }', advanced: true },
  { category: 'Pseudo-class', name: 'Where', syntax: ':where(h2, .mark)', description: 'Giống :is nhưng độ ưu tiên của chính nó luôn bằng 0.', example: ':where(nav, aside) a { color: inherit; }', advanced: true },
  { category: 'Pseudo-class', name: 'Has', syntax: '.card:has(img)', description: 'Chọn phần tử nếu bên trong nó có phần tử khớp điều kiện.', example: 'label:has(input:checked) { color: green; }', advanced: true },
  { category: 'Pseudo-element', name: 'Before', syntax: 'h2::before', description: 'Chèn phần tử giả vào phía trước nội dung, thường để trang trí.', example: 'h2::before { content: "✦ "; }' },
  { category: 'Pseudo-element', name: 'After', syntax: 'a[href$=".pdf"]::after', description: 'Chèn phần tử giả vào phía sau nội dung.', example: 'a[href$=".pdf"]::after { content: " (PDF)"; }' },
  { category: 'Pseudo-element', name: 'First letter', syntax: 'p::first-letter', description: 'Chọn ký tự đầu tiên của khối văn bản.', example: 'p::first-letter { font-size: 2em; }' },
  { category: 'Pseudo-element', name: 'First line', syntax: 'p::first-line', description: 'Chọn dòng văn bản đầu tiên hiển thị của phần tử.', example: 'p::first-line { font-weight: bold; }' },
  { category: 'Pseudo-element', name: 'Selection', syntax: '::selection', description: 'Định dạng phần văn bản người dùng đang bôi đen.', example: '::selection { background: #ffe29a; }' },
  { category: 'Nâng cao', name: 'Specificity', syntax: '#id > .class > tag', description: 'Độ ưu tiên theo thứ tự: inline, ID, class/attribute/pseudo-class, thẻ/pseudo-element.', example: '#hero .title { color: green; }', advanced: true },
  { category: 'Nâng cao', name: 'Cascade & inheritance', syntax: 'Nguồn → Độ ưu tiên → Thứ tự', description: 'Khi xung đột, CSS xét nguồn, độ ưu tiên rồi thứ tự khai báo. Một số thuộc tính được kế thừa.', example: 'color, font-size thường được kế thừa.', advanced: true }
];

const defaultState = () => ({
  profile: { name: 'Nhà thám hiểm', avatar: 'compass', dailyGoal: 4 },
  completed: [],
  stars: {},
  xp: 0,
  streak: 1,
  lastVisit: todayKey(),
  daily: { date: todayKey(), ids: [] },
  currentRegion: 0,
  mapCollapsed: window.innerWidth <= 980,
  stats: { attempts: 0, correct: 0, hints: 0 },
  seenWelcome: false
});

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem('selector-atlas-v1'));
    if (!saved) return defaultState();
    const base = defaultState();
    const state = { ...base, ...saved, profile: { ...base.profile, ...saved.profile }, stats: { ...base.stats, ...saved.stats } };
    if (state.daily.date !== todayKey()) state.daily = { date: todayKey(), ids: [] };
    if (state.lastVisit !== todayKey()) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
      state.streak = state.lastVisit === yesterdayKey ? state.streak + 1 : 1;
      state.lastVisit = todayKey();
    }
    state.completed = state.completed.filter(id => regions.some(region => region.challenges.some(challenge => challenge.id === id)));
    return state;
  } catch {
    return defaultState();
  }
}

let state = loadState();
let currentChallengeIndex = 0;
let selectedAnswer = '';
let currentSceneView = 'visual';
let currentDocCategory = 'Tất cả';
let usedHint = false;
let challengeAttempts = 0;
let checkedResult = null;
let replayMode = false;
let toastTimer;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const saveState = () => localStorage.setItem('selector-atlas-v1', JSON.stringify(state));
const completedSet = () => new Set(state.completed);
const regionCompleted = (region) => region.challenges.every(challenge => state.completed.includes(challenge.id));
const regionCount = (region) => region.challenges.filter(challenge => state.completed.includes(challenge.id)).length;
const allChallenges = regions.flatMap(region => region.challenges);
const playerLevel = () => Math.floor(state.xp / 500) + 1;

function showToast(message) {
  const toast = $('#toast');
  toast.querySelector('span').textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function updateGlobalStats() {
  $('#streak-value').textContent = state.streak;
  $('#welcome-name').textContent = state.profile.name;
  $('#top-player-name').textContent = state.profile.name;
  $('#player-level').textContent = `Cấp độ ${playerLevel()}`;
  $('#top-avatar').innerHTML = icon(state.profile.avatar);
  $('#xp-value').textContent = state.xp.toLocaleString('vi-VN');
  $('#xp-progress').style.width = `${(state.xp % 500) / 5}%`;
  const dailyCount = state.daily.ids.length;
  $('#daily-count').textContent = dailyCount;
  $('#daily-target').textContent = `/ ${state.profile.dailyGoal}`;
  $('#goal-ring').style.setProperty('--progress', `${Math.min(dailyCount / state.profile.dailyGoal, 1) * 360}deg`);
  if (dailyCount >= state.profile.dailyGoal) {
    $('#daily-message').textContent = 'Mục tiêu đã đạt!';
    $('#daily-caption').textContent = 'Bạn có thể tiếp tục khám phá';
  } else if (dailyCount > 0) {
    $('#daily-message').textContent = 'Đang trên hành trình';
    $('#daily-caption').textContent = `Còn ${state.profile.dailyGoal - dailyCount} thử thách nữa`;
  } else {
    $('#daily-message').textContent = 'Sẵn sàng khởi hành';
    $('#daily-caption').textContent = `Hoàn thành ${state.profile.dailyGoal} thử thách`;
  }
  $('#overall-count').textContent = `${state.completed.length} / ${allChallenges.length}`;
}

function updateRoute() {
  const map = $('#map-stage');
  const islands = $$('#map-nodes .island');
  if (!map || islands.length < 2) return;
  const mapRect = map.getBoundingClientRect();
  if (!mapRect.width || !mapRect.height) return;
  const points = islands.map(island => {
    const rect = island.getBoundingClientRect();
    return {
      x: (rect.left + rect.width / 2 - mapRect.left) / mapRect.width * 900,
      y: (rect.top + rect.height / 2 - mapRect.top) / mapRect.height * 590
    };
  });
  const path = points.map((point, index) => {
    if (index === 0) return `M${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
    const previous = points[index - 1];
    const middleX = (previous.x + point.x) / 2;
    return `C${middleX.toFixed(1)} ${previous.y.toFixed(1)} ${middleX.toFixed(1)} ${point.y.toFixed(1)} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
  }).join(' ');
  $$('#map-stage .route-halo, #map-stage .route-line, #route-progress').forEach(route => route.setAttribute('d', path));
}

function renderMapLayout() {
  const collapsed = Boolean(state.mapCollapsed);
  $('#content-grid').classList.toggle('map-collapsed', collapsed);
  const toggle = $('#toggle-map');
  toggle.setAttribute('aria-expanded', String(!collapsed));
  toggle.setAttribute('aria-label', collapsed ? 'Mở bản đồ' : 'Thu gọn bản đồ');
  toggle.title = collapsed ? 'Mở bản đồ' : 'Thu gọn bản đồ';
  toggle.querySelector('span').textContent = collapsed ? 'Mở bản đồ' : 'Thu gọn';
  $('#map-summary-count').textContent = `${state.completed.length} / ${allChallenges.length}`;
  const progress = state.completed.length / allChallenges.length * 100;
  $('#content-grid').style.setProperty('--map-progress', `${progress}%`);
  $('#map-summary-percent').textContent = `${Math.round(progress)}%`;
  $('#map-progress-bar').style.width = `${progress}%`;
  updateRoute();
}

function renderMap() {
  $('#map-nodes').innerHTML = regions.map((region, index) => {
    const unlocked = index === 0 || regionCompleted(regions[index - 1]);
    const completed = regionCompleted(region);
    const current = index === state.currentRegion && !completed;
    const count = regionCount(region);
    const classes = [unlocked ? (completed ? 'complete' : 'current') : 'locked', current ? 'current' : ''].filter(Boolean).join(' ');
    return `<button class="region-node ${classes}" style="--island-color:${region.island};--island-accent:${region.color};--island-rotate:${index % 2 ? '5deg' : '-5deg'}" data-region="${index}" aria-label="${region.name}, ${count}/4 thử thách${unlocked ? '' : ', chưa mở'}" ${unlocked ? '' : 'aria-disabled="true"'}>
      <span class="node-number">${completed ? icon('check') : String(index + 1).padStart(2, '0')}</span>
      <span class="island"><svg class="island-art" viewBox="0 0 120 90" aria-hidden="true">${islandArtworks[index]}</svg>${completed || !unlocked ? `<span class="island-status">${icon(completed ? 'check' : 'lock')}</span>` : ''}</span>
      <span class="node-label"><strong>${region.short}</strong><small>${completed ? 'ĐÃ CHINH PHỤC' : unlocked ? `${count} / 4 THỬ THÁCH` : 'CHƯA MỞ KHÓA'}</small></span>
    </button>`;
  }).join('');
  const routeProgress = regions.filter(regionCompleted).length / regions.length * 100;
  $('#route-progress')?.setAttribute('stroke-dasharray', `${routeProgress} 100`);
  renderMapLayout();
  $$('.region-node').forEach(button => button.addEventListener('click', () => {
    const index = Number(button.dataset.region);
    if (index > 0 && !regionCompleted(regions[index - 1])) {
      showToast(`Hoàn thành ${regions[index - 1].short} để mở vùng đất này.`);
      return;
    }
    state.currentRegion = index;
    replayMode = false;
    const region = regions[index];
    const nextIndex = region.challenges.findIndex(challenge => !state.completed.includes(challenge.id));
    currentChallengeIndex = nextIndex === -1 ? 0 : nextIndex;
    saveState();
    renderMap();
    renderQuest();
    if (window.innerWidth < 981) $('#quest-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}

function sceneMarkup(challenge) {
  return challenge.html;
}

function renderQuest() {
  const region = regions[state.currentRegion];
  const challenge = region.challenges[currentChallengeIndex];
  if (regionCompleted(region) && !replayMode) {
    renderRegionCompletion(region);
    return;
  }
  selectedAnswer = '';
  currentSceneView = 'visual';
  usedHint = false;
  challengeAttempts = 0;
  checkedResult = null;
  const isComplete = state.completed.includes(challenge.id) && !replayMode;
  $('#quest-panel').style.setProperty('--region-color', region.color);
  $('#quest-panel').style.setProperty('--region-soft', region.soft);
  $('#quest-panel').innerHTML = `
    <div class="quest-top">
      <div class="quest-region"><span class="quest-region-icon">${icon(region.icon)}</span><div><div class="section-kicker">VÙNG ĐẤT ${String(state.currentRegion + 1).padStart(2, '0')}</div><h2>${region.short}</h2></div></div>
      <span class="quest-count">${String(currentChallengeIndex + 1).padStart(2, '0')} / 04</span>
    </div>
    <div class="quest-progress-dots">${region.challenges.map((item, index) => `<span class="${state.completed.includes(item.id) ? 'done' : index === currentChallengeIndex ? 'current' : ''}"></span>`).join('')}</div>
    <div class="scene-heading"><span>${icon('eye')}Khu vực quan sát</span><div class="scene-toggle"><button class="active" data-view="visual">${icon('eye')}Hình ảnh</button><button data-view="code">${icon('code')}HTML</button></div></div>
    <div class="quest-scene" id="quest-scene"></div>
    <div class="dom-peek" id="dom-peek">${icon('layers')}<span>Chạm vào một phần tử để xem cấu trúc của nó.</span></div>
    <div class="challenge-question"><div class="question-kicker">${icon('target')}NHIỆM VỤ ${isComplete ? '· ĐÃ HOÀN THÀNH' : ''}</div><h3>${challenge.prompt}</h3></div>
    <div class="answer-grid">${challenge.options.map((option, index) => `<button class="answer-option" data-answer="${escapeHtml(option)}" ${isComplete ? 'disabled' : ''}><span class="radio"></span><code>${escapeHtml(option)}</code></button>`).join('')}</div>
    <div class="custom-answer"><input id="custom-selector" aria-label="Tự nhập CSS selector" placeholder="Hoặc tự viết selector..." value="${isComplete ? escapeHtml(challenge.answer) : ''}" ${isComplete ? 'disabled' : ''}><button id="check-custom" aria-label="Kiểm tra selector tự nhập" ${isComplete ? 'disabled' : ''}>${icon('arrow')}</button></div>
    <div id="quest-feedback"></div>
    <div class="quest-actions"><button class="button ghost" id="hint-button">${icon('bulb')}Gợi ý</button>${isComplete ? `<button class="button primary" id="next-challenge">${currentChallengeIndex < 3 ? 'Thử thách tiếp theo' : 'Xem vùng đất'}${icon('arrow')}</button>` : `<button class="button primary" id="check-answer" disabled>Kiểm tra selector${icon('arrow')}</button>`}</div>`;

  renderScene(challenge);
  if (isComplete) {
    selectedAnswer = challenge.answer;
    $$('.answer-option').forEach(option => option.classList.toggle('correct', option.dataset.answer === challenge.answer));
    $('#custom-selector').value = challenge.answer;
    $('#quest-feedback').innerHTML = `<div class="feedback success">${icon('check')}<div><strong>Bạn đã chinh phục thử thách này</strong>${challenge.explanation}</div></div>`;
  }

  $$('.scene-toggle button').forEach(button => button.addEventListener('click', () => {
    currentSceneView = button.dataset.view;
    $$('.scene-toggle button').forEach(item => item.classList.toggle('active', item === button));
    renderScene(challenge);
  }));
  $$('.answer-option').forEach(button => button.addEventListener('click', () => selectAnswer(button.dataset.answer, challenge)));
  $('#custom-selector').addEventListener('input', event => {
    selectedAnswer = normalizeSelector(event.target.value);
    $$('.answer-option').forEach(option => option.classList.remove('selected', 'wrong', 'correct'));
    if ($('#check-answer')) $('#check-answer').disabled = !selectedAnswer;
    if (selectedAnswer) previewMatches(selectedAnswer, challenge);
  });
  $('#custom-selector').addEventListener('keydown', event => {
    if (event.key === 'Enter' && selectedAnswer && !isComplete) checkAnswer();
  });
  $('#check-custom').addEventListener('click', () => selectedAnswer && checkAnswer());
  $('#check-answer')?.addEventListener('click', checkAnswer);
  $('#hint-button').addEventListener('click', () => showHint(challenge));
  $('#next-challenge')?.addEventListener('click', () => {
    if (currentChallengeIndex < 3) {
      currentChallengeIndex += 1;
    } else {
      renderRegionCompletion(region);
      return;
    }
    renderQuest();
  });
}

function createMarkupRoot(html) {
  const template = document.createElement('template');
  template.innerHTML = html;
  return template.content;
}

function queryChallenge(selector, html) {
  return createMarkupRoot(html).querySelectorAll(selector);
}

function formatHtml(html) {
  const voidElements = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  const booleanAttributes = new Set(['checked', 'disabled', 'selected', 'required', 'readonly', 'multiple', 'autofocus']);
  const serializeNode = (node, depth) => {
    const padding = '  '.repeat(depth);
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent.replace(/\s+/g, ' ').trim();
      return text ? `${padding}${text}` : '';
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const tag = node.tagName.toLowerCase();
    const attributes = [...node.attributes].map(attribute => booleanAttributes.has(attribute.name) && attribute.value === '' ? ` ${attribute.name}` : ` ${attribute.name}=${JSON.stringify(attribute.value)}`).join('');
    if (voidElements.has(tag)) return `${padding}<${tag}${attributes}>`;
    const open = `<${tag}${attributes}>`;
    const close = `</${tag}>`;
    const children = [...node.childNodes];
    if (children.length === 1 && children[0].nodeType === Node.TEXT_NODE) {
      return `${padding}${open}${children[0].textContent.trim()}${close}`;
    }
    const childLines = children.map(child => serializeNode(child, depth + 1)).filter(Boolean);
    return childLines.length ? [`${padding}${open}`, ...childLines, `${padding}${close}`].join('\n') : `${padding}${open}${close}`;
  };
  return [...createMarkupRoot(html).childNodes].map(node => serializeNode(node, 0)).filter(Boolean).join('\n');
}

function highlightHtml(code) {
  return escapeHtml(code)
    .replace(/(&lt;\/?)([a-z][\w-]*)(?=[\s&gt;])/gi, '$1<span class="code-tag">$2</span>')
    .replace(/(\s)([a-z_:][\w:.-]*)(=)(&quot;.*?&quot;)/gi, '$1<span class="code-attr">$2</span>$3<span class="code-string">$4</span>')
    .replace(/(\s)(checked|disabled|selected|required|readonly|multiple|autofocus)(?=[\s&gt;])/gi, '$1<span class="code-attr">$2</span>')
    .replace(/(\/&gt;|&lt;\/?|&gt;)/g, '<span class="code-punc">$1</span>');
}

function renderScene(challenge) {
  const scene = $('#quest-scene');
  if (currentSceneView === 'code') {
    const lines = formatHtml(challenge.html).split('\n');
    scene.innerHTML = `<div class="scene-code pretty-code" role="region" aria-label="Mẫu HTML định dạng">${lines.map((line, index) => `<div class="code-line"><span class="line-number" aria-hidden="true">${index + 1}</span><code>${highlightHtml(line) || '&nbsp;'}</code></div>`).join('')}</div>`;
    $('#dom-peek').innerHTML = `${icon('code')}<span>Mẫu HTML đã được thụt lề và tô màu cú pháp.</span>`;
    return;
  }
  scene.innerHTML = sceneMarkup(challenge);
  scene.querySelectorAll('[id]').forEach(element => element.addEventListener('click', event => {
    event.stopPropagation();
    scene.querySelectorAll('.inspected').forEach(item => item.classList.remove('inspected'));
    element.classList.add('inspected');
    const classes = element.classList.length ? `.${[...element.classList].join('.')}` : '';
    $('#dom-peek').innerHTML = `${icon('target')}<span><strong>${escapeHtml(element.tagName.toLowerCase())}${escapeHtml(element.id ? '#' + element.id : '')}${escapeHtml(classes)}</strong> · ${element.textContent.trim().slice(0, 36)}</span>`;
  }));
  if (selectedAnswer) previewMatches(selectedAnswer, challenge);
  updateMatchPeek(selectedAnswer, challenge);
}

function updateMatchPeek(selector, challenge) {
  const peek = $('#dom-peek');
  if (!peek || !selector) return;
  if (challenge.custom) {
    peek.innerHTML = `${icon('sparkles')}<span><strong>${escapeHtml(selector)}</strong> · Xem trước trạng thái tương ứng.</span>`;
    return;
  }
  try {
    const matches = queryChallenge(selector, challenge.html).length;
    peek.innerHTML = `${icon('target')}<span><strong>${matches} phần tử</strong> được chọn · Mục tiêu: ${challenge.targets.length}.</span>`;
  } catch {
    peek.innerHTML = `${icon('info')}<span>Selector chưa hợp lệ.</span>`;
  }
}

function previewMatches(selector, challenge) {
  const scene = $('#quest-scene');
  if (!scene || currentSceneView !== 'visual') return;
  scene.querySelectorAll('.match').forEach(element => element.classList.remove('match'));
  if (challenge.custom) {
    const normalized = normalizeSelector(selector);
    scene.querySelectorAll('[data-match-label]').forEach(element => {
      if (normalizeSelector(element.dataset.matchLabel) === normalized) element.classList.add('match');
    });
    return;
  }
  try {
    scene.querySelectorAll(selector).forEach(element => element.classList.add('match'));
  } catch {
    return;
  }
}

function selectAnswer(answer, challenge) {
  selectedAnswer = answer;
  $$('.answer-option').forEach(option => {
    option.classList.toggle('selected', option.dataset.answer === answer);
    option.classList.remove('wrong', 'correct');
  });
  $('#custom-selector').value = answer;
  $('#check-answer').disabled = false;
  previewMatches(answer, challenge);
  updateMatchPeek(answer, challenge);
}

function selectorMatchesTargets(selector, challenge) {
  if (challenge.custom) return normalizeSelector(selector) === normalizeSelector(challenge.answer);
  try {
    const matches = [...queryChallenge(selector, challenge.html)];
    return matches.length === challenge.targets.length && challenge.targets.every(target => matches.some(element => element.id === target));
  } catch {
    return false;
  }
}

function selectorIsValid(selector, challenge) {
  if (!selector) return false;
  if (challenge.custom) return true;
  try {
    queryChallenge(selector, challenge.html);
    return true;
  } catch {
    return false;
  }
}

function checkAnswer() {
  const challenge = regions[state.currentRegion].challenges[currentChallengeIndex];
  if (!selectedAnswer || (state.completed.includes(challenge.id) && !replayMode)) return;
  challengeAttempts += 1;
  state.stats.attempts += 1;
  if (!selectorIsValid(selectedAnswer, challenge)) {
    $('#quest-feedback').innerHTML = `<div class="feedback error">${icon('info')}<div><strong>Selector chưa hợp lệ</strong>Kiểm tra lại dấu ngoặc, dấu hai chấm hoặc tên lớp nhé.</div></div>`;
    return;
  }
  if (selectorMatchesTargets(selectedAnswer, challenge)) {
    state.stats.correct += 1;
    completeChallenge(challenge);
  } else {
    $$('.answer-option').forEach(option => option.classList.toggle('wrong', option.dataset.answer === selectedAnswer));
    let matchCount = 0;
    if (!challenge.custom) {
      try {
        matchCount = queryChallenge(selectedAnswer, challenge.html).length;
      } catch {
        matchCount = 0;
      }
    }
    $('#quest-feedback').innerHTML = `<div class="feedback error">${icon('target')}<div><strong>Chưa khớp mục tiêu</strong>${challenge.custom ? 'Hãy nghĩ lại về loại selector và trạng thái mà nhiệm vụ yêu cầu.' : `Selector của bạn chọn ${matchCount} phần tử, trong khi mục tiêu cần ${challenge.targets.length} phần tử. Quan sát phần tử được tô sáng và thử lại.`}</div></div>`;
    saveState();
  }
}

function completeChallenge(challenge) {
  const alreadyCompleted = state.completed.includes(challenge.id);
  const stars = challengeAttempts === 1 && !usedHint ? 3 : (usedHint || challengeAttempts <= 3 ? 2 : 1);
  if (!alreadyCompleted) {
    state.completed.push(challenge.id);
    state.stars[challenge.id] = Math.max(state.stars[challenge.id] || 0, stars);
    state.xp += 100 + stars * 25;
    if (!state.daily.ids.includes(challenge.id)) state.daily.ids.push(challenge.id);
  }
  const region = regions[state.currentRegion];
  const justFinishedRegion = regionCompleted(region) && !alreadyCompleted && !replayMode;
  if (replayMode) {
    showToast('Ôn tập hoàn tất. Tiến trình chính được giữ nguyên.');
  } else if (justFinishedRegion) {
    state.xp += 200;
    showToast(`Đã mở khóa ${regions[state.currentRegion + 1]?.short || 'huy hiệu cuối hành trình'}!`);
  } else {
    showToast(`Chính xác! +${100 + stars * 25} XP`);
  }
  checkedResult = true;
  saveState();
  updateGlobalStats();
  renderMap();
  $$('.answer-option').forEach(option => {
    option.disabled = true;
    option.classList.remove('wrong', 'selected');
    option.classList.toggle('correct', option.dataset.answer === challenge.answer);
  });
  $('#custom-selector').disabled = true;
  $('#check-custom').disabled = true;
  $('#check-answer').disabled = true;
  $('#hint-button').disabled = true;
  $('#quest-feedback').innerHTML = `<div class="feedback success">${icon('check')}<div><strong>Chinh phục thành công!</strong>${challenge.explanation}</div></div>`;
  $('.quest-actions').innerHTML = `<button class="button ghost" id="review-doc">${icon('book')}Đọc thêm</button><button class="button primary" id="next-challenge">${currentChallengeIndex < 3 ? 'Tiếp tục hành trình' : 'Xem vùng đất'}${icon('arrow')}</button>`;
  $('#review-doc').addEventListener('click', () => openDocs(regions[state.currentRegion].id));
  $('#next-challenge').addEventListener('click', () => {
    if (currentChallengeIndex < 3) {
      currentChallengeIndex += 1;
      renderQuest();
    } else {
      renderRegionCompletion(region);
    }
  });
}

function showHint(challenge) {
  if (state.completed.includes(challenge.id)) return;
  usedHint = true;
  state.stats.hints += 1;
  saveState();
  $('#quest-feedback').innerHTML = `<div class="feedback success">${icon('bulb')}<div><strong>Một manh mối nhỏ</strong>${challenge.hint}</div></div>`;
  $('#hint-button').disabled = true;
}

function renderRegionCompletion(region) {
  const earnedStars = region.challenges.reduce((sum, challenge) => sum + (state.stars[challenge.id] || 0), 0);
  const nextRegion = regions[state.currentRegion + 1];
  $('#quest-panel').innerHTML = `<div class="completion-card">
    <div class="completion-badge">${icon(region.icon)}</div>
    <div class="section-kicker">VÙNG ĐẤT ${String(state.currentRegion + 1).padStart(2, '0')}</div>
    <h3>${region.name}</h3>
    <div class="completion-stars">${[1,2,3].map(star => icon('star', earnedStars >= star * 4 - 3 ? '' : 'empty')).join('')}</div>
    <p>${region.description}<br>Bạn đã hoàn thành cả 4 thử thách và nhận thêm <strong>200 XP</strong>.</p>
    <button class="button primary" id="continue-region">${nextRegion ? `Đi tới ${nextRegion.short}` : 'Xem thành tích của bạn'}${icon('arrow')}</button>
    <button class="button ghost" id="replay-region">${icon('reset')}Ôn tập vùng đất</button>
  </div>`;
  $('#continue-region').addEventListener('click', () => {
    if (nextRegion) {
      state.currentRegion += 1;
      replayMode = false;
      currentChallengeIndex = 0;
      saveState();
      renderMap();
      renderQuest();
    } else {
      openAchievements();
    }
  });
  $('#replay-region').addEventListener('click', () => {
    replayMode = true;
    currentChallengeIndex = 0;
    renderQuest();
  });
}

function openProfile() {
  $('#profile-name').value = state.profile.name === 'Nhà thám hiểm' ? '' : state.profile.name;
  $('#daily-goal-select').value = state.profile.dailyGoal;
  $$('.avatar-option').forEach(option => option.classList.toggle('selected', option.dataset.avatar === state.profile.avatar));
  $('#profile-dialog').showModal();
}

function saveProfile(event) {
  event.preventDefault();
  const name = $('#profile-name').value.trim();
  state.profile.name = name || 'Nhà thám hiểm';
  state.profile.dailyGoal = Number($('#daily-goal-select').value);
  state.seenWelcome = true;
  saveState();
  updateGlobalStats();
  $('#profile-dialog').close();
  showToast(`Hành trình của ${state.profile.name} đã được lưu.`);
}

function openDocs(regionId = '') {
  $('#docs-dialog').showModal();
  $('#docs-search').value = '';
  const categories = ['Tất cả', ...new Set(docs.map(doc => doc.category))];
  $('#docs-filters').innerHTML = categories.map(category => `<button class="docs-filter ${category === currentDocCategory ? 'active' : ''}" data-category="${category}">${category}</button>`).join('');
  $$('.docs-filter').forEach(button => button.addEventListener('click', () => {
    currentDocCategory = button.dataset.category;
    $$('.docs-filter').forEach(item => item.classList.toggle('active', item === button));
    renderDocs();
  }));
  if (regionId) {
    const region = regions.findIndex(item => item.id === regionId);
    const categoryMap = ['Cơ bản', 'Kết hợp', 'Thuộc tính', 'Pseudo-class', 'Pseudo-class', 'Nâng cao'];
    currentDocCategory = categoryMap[region] || 'Tất cả';
    $$('.docs-filter').forEach(item => item.classList.toggle('active', item.dataset.category === currentDocCategory));
  }
  renderDocs();
  setTimeout(() => $('#docs-search').focus(), 80);
}

function renderDocs() {
  const query = normalizeSearch($('#docs-search').value);
  const filtered = docs.filter(doc => (currentDocCategory === 'Tất cả' || doc.category === currentDocCategory) && normalizeSearch(`${doc.name} ${doc.syntax} ${doc.description}`).includes(query));
  $('#docs-grid').innerHTML = filtered.map(doc => `<article class="doc-card"><div class="doc-card-top"><span class="doc-category">${doc.category}</span><i class="doc-level ${doc.advanced ? 'advanced' : ''}" title="${doc.advanced ? 'Nâng cao' : 'Cơ bản'}"></i></div><code>${escapeHtml(doc.syntax)}</code><h3>${doc.name}</h3><p>${doc.description}</p><div class="doc-example">${escapeHtml(doc.example)}</div></article>`).join('');
  $('#docs-empty').hidden = filtered.length > 0;
}

function openJournal() {
  const accuracy = state.stats.attempts ? Math.round(state.stats.correct / state.stats.attempts * 100) : 0;
  const stars = Object.values(state.stars).reduce((sum, value) => sum + value, 0);
  $('#journal-stats').innerHTML = [
    ['xp', state.xp.toLocaleString('vi-VN'), 'Tổng kinh nghiệm'],
    ['check', `${state.completed.length}/24`, 'Thử thách'],
    ['star', stars, 'Sao đạt được'],
    ['target', `${accuracy}%`, 'Tỷ lệ chính xác']
  ].map(([iconName, value, label]) => `<div class="journal-stat">${icon(iconName)}<strong>${value}</strong><span>${label}</span></div>`).join('');
  $('#journal-regions').innerHTML = regions.map(region => `<div class="journal-region" style="--region-soft:${region.soft};--region-color:${region.color}"><span class="journal-region-icon">${icon(region.icon)}</span><div><h3>${region.name}</h3><p>${region.tagline}</p></div><strong>${regionCount(region)}/4</strong></div>`).join('');
  $('#journal-dialog').showModal();
}

function openAchievements() {
  const achievements = [
    { icon: 'flag', name: 'Bước chân đầu tiên', description: 'Hoàn thành thử thách đầu tiên.', unlocked: state.completed.length >= 1 },
    { icon: 'leaf', name: 'Chủ nhân đồng cỏ', description: 'Chinh phục trọn vùng Đồng cỏ.', unlocked: regionCompleted(regions[0]) },
    { icon: 'mountain', name: 'Người dẫn đường rừng', description: 'Chinh phục trọn vùng Rừng cây.', unlocked: regionCompleted(regions[1]) },
    { icon: 'gem', name: 'Thợ săn di vật', description: 'Chinh phục trọn vùng Hẻm núi.', unlocked: regionCompleted(regions[2]) },
    { icon: 'sparkles', name: 'Tinh thông trạng thái', description: 'Chinh phục trọn vùng Thung lũng.', unlocked: regionCompleted(regions[3]) },
    { icon: 'trophy', name: 'Nhà chinh phục Atlas', description: 'Hoàn thành toàn bộ 24 thử thách.', unlocked: state.completed.length === 24 },
    { icon: 'flame', name: 'Ngọn lửa bền bỉ', description: 'Học liên tiếp trong 3 ngày.', unlocked: state.streak >= 3 },
    { icon: 'star', name: 'Ba sao rực rỡ', description: 'Đạt ít nhất 10 sao.', unlocked: Object.values(state.stars).reduce((sum, value) => sum + value, 0) >= 10 },
    { icon: 'compass', name: 'Nhà thám hiểm tận tâm', description: 'Đạt tổng cộng 1.500 XP.', unlocked: state.xp >= 1500 }
  ];
  $('#achievements-grid').innerHTML = achievements.map(item => `<div class="achievement ${item.unlocked ? '' : 'locked'}"><span class="achievement-icon">${icon(item.unlocked ? item.icon : 'lock')}</span>${item.unlocked ? `<span class="achievement-check">${icon('check')}</span>` : ''}<h3>${item.name}</h3><p>${item.description}</p></div>`).join('');
  $('#achievements-dialog').showModal();
}

$$('.rail-button').forEach(button => button.addEventListener('click', () => {
  const action = button.dataset.action;
  $$('.rail-button').forEach(item => item.classList.toggle('active', item === button));
  if (action === 'docs') openDocs();
  if (action === 'journal') openJournal();
  if (action === 'achievements') openAchievements();
  if (action === 'profile') openProfile();
  if (action === 'map') {
    state.mapCollapsed = false;
    saveState();
    renderMapLayout();
    document.querySelector('.map-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}));

$$('[data-close]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.close).close()));
$$('dialog').forEach(dialog => dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
}));
$('#open-profile').addEventListener('click', openProfile);
$('#profile-form').addEventListener('submit', saveProfile);
$$('.avatar-option').forEach(button => button.addEventListener('click', () => {
  state.profile.avatar = button.dataset.avatar;
  $$('.avatar-option').forEach(item => item.classList.toggle('selected', item === button));
}));
$('#open-docs-search').addEventListener('click', () => openDocs());
$('#docs-search').addEventListener('input', renderDocs);
$('#how-to-play').addEventListener('click', () => $('#howto-dialog').showModal());
$('#toggle-map').addEventListener('click', () => {
  state.mapCollapsed = !state.mapCollapsed;
  saveState();
  renderMapLayout();
});
window.addEventListener('resize', () => requestAnimationFrame(updateRoute));
$('.brand').addEventListener('click', event => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  $$('.rail-button').forEach(button => button.classList.toggle('active', button.dataset.action === 'map'));
});
document.addEventListener('keydown', event => {
  const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);
  if (event.key === '/' && !typing && !$('dialog[open]')) {
    event.preventDefault();
    openDocs();
  }
});

function initializeChallenge() {
  const region = regions[state.currentRegion];
  const nextIndex = region.challenges.findIndex(challenge => !state.completed.includes(challenge.id));
  currentChallengeIndex = nextIndex === -1 ? 0 : nextIndex;
}

updateGlobalStats();
initializeChallenge();
renderMap();
renderQuest();
if (!state.seenWelcome) setTimeout(openProfile, 450);
