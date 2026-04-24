const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');

const PORT = 3000;

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const mockMovies = [
  { id: '1291546', title: '肖申克的救赎', year: '1994', rating: { average: 9.7, stars: '50' }, genres: ['犯罪', '剧情'], images: { small: '/static/preview/movie.png', medium: '/static/preview/movie.png', large: '/static/preview/movie.png' }, cast: [{ name: '蒂姆·罗宾斯' }, { name: '摩根·弗里曼' }], directors: [{ name: '弗兰克·德拉邦特' }] },
  { id: '1291561', title: '霸王别姬', year: '1993', rating: { average: 9.6, stars: '50' }, genres: ['剧情', '爱情'], images: { small: '/static/preview/movie.png', medium: '/static/preview/movie.png', large: '/static/preview/movie.png' }, cast: [{ name: '张国荣' }, { name: '张丰毅' }], directors: [{ name: '陈凯歌' }] },
  { id: '1292720', title: '阿甘正传', year: '1994', rating: { average: 9.5, stars: '45' }, genres: ['剧情', '爱情'], images: { small: '/static/preview/movie.png', medium: '/static/preview/movie.png', large: '/static/preview/movie.png' }, cast: [{ name: '汤姆·汉克斯' }, { name: '罗宾·怀特' }], directors: [{ name: '罗伯特·泽米吉斯' }] },
  { id: '1295644', title: '这个杀手不太冷', year: '1994', rating: { average: 9.4, stars: '45' }, genres: ['剧情', '动作'], images: { small: '/static/preview/movie.png', medium: '/static/preview/movie.png', large: '/static/preview/movie.png' }, cast: [{ name: '让·雷诺' }, { name: '娜塔莉·波特曼' }], directors: [{ name: '吕克·贝松' }] },
  { id: '1292063', title: '泰坦尼克号', year: '1997', rating: { average: 9.4, stars: '45' }, genres: ['剧情', '爱情'], images: { small: '/static/preview/movie.png', medium: '/static/preview/movie.png', large: '/static/preview/movie.png' }, cast: [{ name: '莱昂纳多·迪卡普里奥' }, { name: '凯特·温丝莱特' }], directors: [{ name: '詹姆斯·卡梅隆' }] },
  { id: '1292722', title: '千与千寻', year: '2001', rating: { average: 9.3, stars: '45' }, genres: ['动画', '奇幻'], images: { small: '/static/preview/movie.png', medium: '/static/preview/movie.png', large: '/static/preview/movie.png' }, cast: [{ name: '柊瑠美' }, { name: '入野自由' }], directors: [{ name: '宫崎骏' }] },
  { id: '1295124', title: '美丽人生', year: '1997', rating: { average: 9.5, stars: '45' }, genres: ['剧情', '喜剧'], images: { small: '/static/preview/movie.png', medium: '/static/preview/movie.png', large: '/static/preview/movie.png' }, cast: [{ name: '罗伯托·贝尼尼' }, { name: '尼可莱塔·布拉斯基' }], directors: [{ name: '罗伯托·贝尼尼' }] },
];

const mockBooks = [
  { id: '1003078', title: '百年孤独', author: ['加西亚·马尔克斯'], rating: { average: 9.3 }, image: '/static/preview/book.png' },
  { id: '1200849', title: '活着', author: ['余华'], rating: { average: 9.4 }, image: '/static/preview/book.png' },
  { id: '1046265', title: '挪威的森林', author: ['村上春树'], rating: { average: 8.1 }, image: '/static/preview/book.png' },
  { id: '3259440', title: '三体', author: ['刘慈欣'], rating: { average: 9.3 }, image: '/static/preview/book.png' },
  { id: '1084336', title: '围城', author: ['钱钟书'], rating: { average: 9.0 }, image: '/static/preview/book.png' },
  { id: '1012993', title: '红楼梦', author: ['曹雪芹'], rating: { average: 9.6 }, image: '/static/preview/book.png' },
  { id: '1008145', title: '局外人', author: ['阿尔贝·加缪'], rating: { average: 9.1 }, image: '/static/preview/book.png' },
];

const mockMusic = [
  { id: '1415532', title: '叶惠美', artist: '周杰伦', rating: { average: 9.6 }, image: '/static/preview/music.png' },
  { id: '1426516', title: '七里香', artist: '周杰伦', rating: { average: 9.4 }, image: '/static/preview/music.png' },
  { id: '1413702', title: '十一月的萧邦', artist: '周杰伦', rating: { average: 9.3 }, image: '/static/preview/music.png' },
  { id: '1406306', title: '依然范特西', artist: '周杰伦', rating: { average: 9.2 }, image: '/static/preview/music.png' },
  { id: '1394282', title: '我很忙', artist: '周杰伦', rating: { average: 8.9 }, image: '/static/preview/music.png' },
  { id: '3814432', title: '跨时代', artist: '周杰伦', rating: { average: 9.1 }, image: '/static/preview/music.png' },
  { id: '5914825', title: '惊叹号', artist: '周杰伦', rating: { average: 8.5 }, image: '/static/preview/music.png' },
];

function generateMovieResponse(subjects, title = '电影列表') {
  return JSON.stringify({
    count: subjects.length,
    start: 0,
    total: subjects.length,
    title: title,
    subjects: subjects
  });
}

function generateBookResponse(books) {
  return JSON.stringify({
    count: books.length,
    start: 0,
    total: books.length,
    books: books
  });
}

function generateMusicResponse(music) {
  return JSON.stringify({
    count: music.length,
    start: 0,
    total: music.length,
    musics: music
  });
}

function handleApiRequest(req, res, body) {
  const reqVal = querystring.parse(body);
  const path = reqVal.path || '';
  
  console.log('API Request:', path);
  
  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'PUT,POST,GET,DELETE',
    'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, token, Accept'
  });
  
  if (path.includes('/movie/in_theaters')) {
    res.end(generateMovieResponse(mockMovies, '影院热映'));
  } else if (path.includes('/movie/top250')) {
    res.end(generateMovieResponse(mockMovies, 'Top250'));
  } else if (path.includes('/movie/coming_soon')) {
    res.end(generateMovieResponse(mockMovies.slice(0, 5), '即将上映'));
  } else if (path.includes('/movie/search')) {
    const query = reqVal.content || '';
    const searchResults = mockMovies.filter(m => 
      m.title.includes(query) || query.includes(m.title)
    );
    res.end(generateMovieResponse(searchResults.length > 0 ? searchResults : mockMovies, '搜索结果'));
  } else if (path.includes('/movie/subject/')) {
    const idMatch = path.match(/\/subject\/(\d+)/);
    const id = idMatch ? idMatch[1] : '';
    const movie = mockMovies.find(m => m.id === id) || mockMovies[0];
    res.end(JSON.stringify(movie));
  } else if (path.includes('/book/search')) {
    res.end(generateBookResponse(mockBooks));
  } else if (path.includes('/music/search')) {
    res.end(generateMusicResponse(mockMusic));
  } else {
    res.end(generateMovieResponse(mockMovies, '电影列表'));
  }
}

const server = http.createServer((req, res) => {
  if (req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      handleApiRequest(req, res, body);
    });
    return;
  }

  let filePath = '.' + req.url.split('?')[0];
  if (filePath === './') {
    filePath = './index.html';
  }

  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(path.join(__dirname, 'dist', filePath), (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        fs.readFile(path.join(__dirname, 'dist', 'index.html'), (error, content) => {
          if (error) {
            res.writeHead(404);
            res.end('Not Found');
          } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(content, 'utf-8');
          }
        });
      } else {
        res.writeHead(500);
        res.end('Server Error: ' + error.code);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log(`Static files served from: ${path.join(__dirname, 'dist')}`);
  console.log(`API requests will be handled with mock data`);
});
