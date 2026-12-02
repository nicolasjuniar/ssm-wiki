// Daftar artis/grup SM Entertainment yang tampil di SuperStar SMTOWN.
// Informasi ringkas disusun dari Wikipedia, Google Play Store, dan komunitas SSM.

export const artistTypes = ['Semua', 'Boy Group', 'Girl Group', 'Solo', 'Unit & Sub-unit', 'Proyek Khusus']

export const artists = [
  // ── Boy Groups ──
  { name: 'TVXQ!', type: 'Boy Group', debut: 2003, members: 2, color: '#f59e0b', info: 'Duo legendaris (U-Know & Max), pionir K-pop generasi pertama di game ini.', hits: ['Mirotic', 'Catch Me', 'Keep Your Head Down'] },
  { name: 'Super Junior', type: 'Boy Group', debut: 2005, members: 13, color: '#3b82f6', info: 'Grup 13 anggota dengan katalog lagu besar dan salah satu deck paling populer.', hits: ['Sorry Sorry', 'Mr. Simple', 'Mamacita'] },
  { name: 'SHINee', type: 'Boy Group', debut: 2008, members: 5, color: '#22d3ee', info: 'Dikenal dengan chart yang cukup menantang, terutama lagu-lagu dance.', hits: ['Ring Ding Dong', 'Lucifer', 'Sherlock'] },
  { name: 'EXO', type: 'Boy Group', debut: 2012, members: 9, color: '#a78bfa', info: 'Salah satu grup dengan koleksi kartu dan lagu terbesar di SSM.', hits: ['Growl', 'Call Me Baby', 'Monster'] },
  { name: 'NCT 127', type: 'Boy Group', debut: 2016, members: 10, color: '#f472b6', info: 'Unit NCT berbasis Seoul dengan banyak lagu berlevel tinggi.', hits: ['Cherry Bomb', 'Kick It', 'Fact Check'] },
  { name: 'NCT DREAM', type: 'Boy Group', debut: 2016, members: 7, color: '#fb923c', info: 'Unit termuda NCT; pemegang beberapa lagu tersulit di game.', hits: ['Boom', 'Glitch Mode', 'Saturday Drip'] },
  { name: 'NCT U', type: 'Boy Group', debut: 2016, members: 0, color: '#818cf8', info: 'Unit rotasi NCT dengan line-up berbeda di tiap lagu.', hits: ['The 7th Sense', 'Boss', 'Baby Don’t Stop'] },
  { name: 'WayV', type: 'Boy Group', debut: 2019, members: 7, color: '#34d399', info: 'Unit NCT berbahasa Mandarin.', hits: ['Regular', 'Love Talk', 'Phantom'] },
  { name: 'SuperM', type: 'Boy Group', debut: 2019, members: 7, color: '#e879f9', info: 'Supergrup proyek SM yang menggabungkan anggota dari beberapa grup.', hits: ['Jopping', 'Super Carrot'] },
  { name: 'RIIZE', type: 'Boy Group', debut: 2023, members: 7, color: '#60a5fa', info: 'Grup baru SM yang lagunya terus ditambahkan lewat update mingguan.', hits: ['Get A Guitar', 'Talk Saxy', 'Love Lee'] },
  { name: 'NCT WISH', type: 'Boy Group', debut: 2024, members: 6, color: '#fcd34d', info: 'Unit NCT berbasis Jepang yang juga masuk ke dalam game.', hits: ['Wish', 'Songbird'] },

  // ── Girl Groups ──
  { name: 'Girls’ Generation', type: 'Girl Group', debut: 2007, members: 9, color: '#f9a8d4', info: 'Grup ikonik dengan banyak lagu bertempo sedang—cocok untuk pemula.', hits: ['Gee', 'Genie', 'Mr. Taxi'] },
  { name: 'f(x)', type: 'Girl Group', debut: 2009, members: 4, color: '#f43f5e', info: 'Grup dengan chart paling terkenal sulit di SSM (Kick, Papi, Cash Me Out).', hits: ['La Cha Ta', 'Electric Shock', '4 Walls'] },
  { name: 'Red Velvet', type: 'Girl Group', debut: 2014, members: 5, color: '#fb7185', info: 'Katalog beragam, dari konsep red hingga velvet dengan chart menantang.', hits: ['Red Flavor', 'Peek-A-Boo', 'Psycho'] },
  { name: 'aespa', type: 'Girl Group', debut: 2020, members: 4, color: '#38bdf8', info: 'Grup dengan konsep metaverse dan banyak lagu baru tiap comeback.', hits: ['Black Mamba', 'Next Level', 'Savage'] },
  { name: 'GOT the beat', type: 'Girl Group', debut: 2022, members: 7, color: '#c084fc', info: 'Supergrup vokal yang terdiri dari anggota various girl group SM.', hits: ['Step Back', 'Stamp On It'] },
  { name: 'Hearts2Hearts', type: 'Girl Group', debut: 2025, members: 8, color: '#fbbf24', info: 'Girl grup terbaru SM yang mulai masuk ke SuperStar SMTOWN.', hits: ['The Chase', 'Style'] },

  // ── Solos ──
  { name: 'BoA', type: 'Solo', debut: 2000, members: 3, color: '#f472b6', info: 'Solois veteran; kartu dan lagunya rutin jadi koleksi favorit.', hits: ['No. 1', 'Valenti', 'Every Heart'] },
  { name: 'Kangta', type: 'Solo', debut: 2001, members: 3, color: '#a3e635', info: 'Penyanyi solois generasi pertama SM.', hits: ['Polaris', 'Beyond The Season'] },
  { name: 'U-Know', type: 'Solo', debut: 2015, members: 3, color: '#fb923c', info: 'Anggota TVXQ! yang juga merilis lagu solo.', hits: ['I’m Not Going To Honor You'] },
  { name: 'Max', type: 'Solo', debut: 2015, members: 3, color: '#f59e0b', info: 'Anggota TVXQ! (Changmin) dengan proyek solo.', hits: ['Rock This House'] },
  { name: 'Kyuhyun', type: 'Solo', debut: 2006, members: 3, color: '#38bdf8', info: 'Vokalis Super Junior dengan banyak lagu ballad.', hits: ['At Gwanghwamun', 'Celebration'] },
  { name: 'Ryeowook', type: 'Solo', debut: 2014, members: 3, color: '#60a5fa', info: 'Vokalis Super Junior, dikenal dengan lagu OST dan ballad.', hits: ['Little Princess'] },
  { name: 'Yesung', type: 'Solo', debut: 2001, members: 3, color: '#f87171', info: 'Vokalis Super Junior dengan warna vokal khas.', hits: ['Here I Am', 'Spring Falling'] },
  { name: 'Henry', type: 'Solo', debut: 2010, members: 3, color: '#4ade80', info: 'Anggota Super Junior-M yang aktif sebagai solois dan produser.', hits: ['Trap', 'Monster'] },
  { name: 'Zhou Mi', type: 'Solo', debut: 2012, members: 3, color: '#2dd4bf', info: 'Anggota Super Junior-M asal Tiongkok.', hits: ['Rewind', 'What’s That'] },
  { name: 'Sungmin', type: 'Solo', debut: 2005, members: 3, color: '#f0abfc', info: 'Anggota Super Junior yang juga merilis lagu solo.', hits: ['My Love, My Love'] },
  { name: 'Donghae', type: 'Solo', debut: 2005, members: 3, color: '#94a3b8', info: 'Anggota Super Junior & D&E.', hits: ['The Beat Goes On'] },
  { name: 'Eunhyuk', type: 'Solo', debut: 2005, members: 3, color: '#818cf8', info: 'Penari utama Super Junior & D&E.', hits: ['Be Me'] },
  { name: 'Taeyeon', type: 'Solo', debut: 2007, members: 3, color: '#e879f9', info: 'Vokalis Girls’ Generation; salah satu solois dengan lagu paling banyak.', hits: ['I', 'Four Seasons', 'INVU'] },
  { name: 'Tiffany', type: 'Solo', debut: 2007, members: 3, color: '#f9a8d4', info: 'Anggota Girls’ Generation dengan karier solo di AS.', hits: ['I Just Wanna Dance'] },
  { name: 'Seohyun', type: 'Solo', debut: 2007, members: 3, color: '#fb7185', info: 'Anggota Girls’ Generation-TTS & Oh!GG.', hits: ['Don’t Say No'] },
  { name: 'DJ Hyo', type: 'Solo', debut: 2018, members: 3, color: '#c084fc', info: 'Hyo dari Girls’ Generation dalam proyek DJ; pemilik lagu sulit Badster & YES.', hits: ['Badster', 'YES'] },
  { name: 'YoonA', type: 'Solo', debut: 2007, members: 3, color: '#fcd34d', info: 'Anggota Girls’ Generation yang juga merilis lagu solo.', hits: ['Summer Night'] },
  { name: 'Yuri', type: 'Solo', debut: 2007, members: 3, color: '#f472b6', info: 'Anggota Girls’ Generation; aktif juga di Oh!GG.', hits: ['Always Find You'] },
  { name: 'Taemin', type: 'Solo', debut: 2008, members: 3, color: '#67e8f9', info: 'Penari dan vokalis SHINee dengan chart yang sering menantang.', hits: ['Move', 'Criminal', 'Advice'] },
  { name: 'Jonghyun', type: 'Solo', debut: 2008, members: 3, color: '#a5b4fc', info: 'Vokalis SHINee dengan katalog ballad dan jazz.', hits: ['Deja-Boo', 'Lonely'] },
  { name: 'Key', type: 'Solo', debut: 2008, members: 3, color: '#fbbf24', info: 'Anggota SHINee dengan gaya musik eclectic.', hits: ['The One', 'I Wanna Be'] },
  { name: 'Onew', type: 'Solo', debut: 2008, members: 3, color: '#93c5fd', info: 'Leader SHINee dengan suara hangat.', hits: ['Blue', 'Dice'] },
  { name: 'Minho', type: 'Solo', debut: 2008, members: 3, color: '#4ade80', info: 'Anggota SHINee, rapper dan aktor.', hits: ['I’m Home'] },
  { name: 'Amber', type: 'Solo', debut: 2009, members: 3, color: '#facc15', info: 'Rapper f(x) dengan gaya androgynous.', hits: ['Shake That Brass'] },
  { name: 'Luna', type: 'Solo', debut: 2009, members: 3, color: '#c084fc', info: 'Vokalis f(x) dengan kemampuan vokal kuat.', hits: ['Free Somebody'] },
  { name: 'Lay', type: 'Solo', debut: 2012, members: 3, color: '#34d399', info: 'Anggota EXO/EXO-M yang juga aktif di Tiongkok.', hits: ['what U need?', 'Lose Control'] },
  { name: 'Chen', type: 'Solo', debut: 2012, members: 3, color: '#fcd34d', info: 'Vokalis EXO dengan suara tinggi khas.', hits: ['Breath', 'Beautiful Goodbye'] },
  { name: 'Baekhyun', type: 'Solo', debut: 2012, members: 3, color: '#f9a8d4', info: 'Vokalis EXO, EXO-CBX & SuperM dengan banyak lagu hit.', hits: ['UN Village', 'Candy', 'Bambi'] },
  { name: 'Suho', type: 'Solo', debut: 2012, members: 3, color: '#a3e635', info: 'Leader EXO dengan lagu-lagu ballad dan rock.', hits: ['Let’s Love', 'Grey Suit'] },
  { name: 'Kai', type: 'Solo', debut: 2012, members: 3, color: '#f43f5e', info: 'Penari utama EXO & SuperM.', hits: ['Mmmh', 'Peaches'] },
  { name: 'D.O.', type: 'Solo', debut: 2012, members: 3, color: '#94a3b8', info: 'Vokalis EXO yang juga merilis album solo.', hits: ['That’s Okay', 'Rose'] },
  { name: 'Xiumin', type: 'Solo', debut: 2012, members: 3, color: '#38bdf8', info: 'Anggota EXO/EXO-CBX.', hits: ['Beyond', 'Can’t Help Myself'] },
  { name: 'Wendy', type: 'Solo', debut: 2014, members: 3, color: '#fda4af', info: 'Vokalis Red Velvet dengan suara bersih.', hits: ['Like Water', 'Wish You Hell'] },
  { name: 'Joy', type: 'Solo', debut: 2014, members: 3, color: '#fb7185', info: 'Anggota Red Velvet yang merilis album solo.', hits: ['From Home', 'Love Splash!'] },
  { name: 'Seulgi', type: 'Solo', debut: 2014, members: 3, color: '#f59e0b', info: 'Penari dan vokalis Red Velvet; bagian dari Irene & Seulgi.', hits: ['28 Reasons', 'monster'] },
  { name: 'Mark', type: 'Solo', debut: 2016, members: 3, color: '#818cf8', info: 'Rapper NCT yang aktif di banyak unit.', hits: ['Child', 'Golden Hour'] },
  { name: 'Taeyong', type: 'Solo', debut: 2016, members: 3, color: '#f472b6', info: 'Leader NCT; lagu AROUND bersama Hitchhiker termasuk yang tersulit.', hits: ['AROUND', 'Shy'] },
  { name: 'Ten', type: 'Solo', debut: 2016, members: 3, color: '#2dd4bf', info: 'Penari NCT & WayV asal Thailand.', hits: ['Birthday', 'Small'] },
  { name: 'Doyoung', type: 'Solo', debut: 2016, members: 3, color: '#60a5fa', info: 'Vokalis NCT 127 dengan album solo.', hits: ['The Story'], },
  { name: 'Lucas', type: 'Solo', debut: 2018, members: 3, color: '#fb923c', info: 'Anggota NCT & WayV dengan proyek solo.', hits: ['Renovate'] },

  // ── Units & Sub-units ──
  { name: 'Super Junior-D&E', type: 'Unit & Sub-unit', debut: 2011, members: 4, color: '#38bdf8', info: 'Sub-unit Donghae & Eunhyuk dengan slots Vocal/Dance per anggota.', hits: ['Oppa Oppa', 'Danger'] },
  { name: 'Super Junior-K.R.Y.', type: 'Unit & Sub-unit', debut: 2006, members: 6, color: '#c4b5fd', info: 'Sub-unit vokal Kyuhyun, Ryeowook & Yesung.', hits: ['The One I Love'] },
  { name: 'Super Junior-M', type: 'Unit & Sub-unit', debut: 2008, members: 8, color: '#f87171', info: 'Sub-unit Tiongkok; lagu “U” dirilis eksklusif di sini.', hits: ['U', 'Break Out'] },
  { name: 'Super Junior-L.S.S.', type: 'Unit & Sub-unit', debut: 2021, members: 6, color: '#facc15', info: 'Sub-unit leap, slowly, sure dari Super Junior.', hits: ['S assets'] },
  { name: 'M&D', type: 'Unit & Sub-unit', debut: 2011, members: 4, color: '#4ade80', info: 'Unit Super Junior (Heeyoung & Eunhyuk).', hits: ['Close To You'] },
  { name: 'EXO-K', type: 'Unit & Sub-unit', debut: 2012, members: 6, color: '#a78bfa', info: 'Sub-unit EXO versi Bahasa Korea.', hits: ['Mama', 'Growl'] },
  { name: 'EXO-M', type: 'Unit & Sub-unit', debut: 2012, members: 6, color: '#f472b6', info: 'Sub-unit EXO versi Bahasa Mandarin.', hits: ['Mama', 'Wolf'] },
  { name: 'EXO-CBX', type: 'Unit & Sub-unit', debut: 2016, members: 6, color: '#fbbf24', info: 'Sub-unit Chen, Baekhyun & Xiumin.', hits: ['Hey Girl', 'Blooming Day'] },
  { name: 'EXO-SC', type: 'Unit & Sub-unit', debut: 2019, members: 4, color: '#38bdf8', info: 'Sub-unit Sehun & Chanyeol.', hits: ['What a life', '1 billion views'] },
  { name: 'Girls’ Generation-TTS', type: 'Unit & Sub-unit', debut: 2012, members: 6, color: '#f9a8d4', info: 'Sub-unit Taeyeon, Tiffany & Seohyun.', hits: ['Twinkle', 'Holler'] },
  { name: 'Girls’ Generation-Oh!GG', type: 'Unit & Sub-unit', debut: 2018, members: 10, color: '#f472b6', info: 'Sub-unit lima anggota Girls’ Generation.', hits: ['Lil’ Touch', 'Soulmate'] },
  { name: 'Red Velvet – Irene & Seulgi', type: 'Unit & Sub-unit', debut: 2020, members: 4, color: '#fb7185', info: 'Sub-unit Irene & Seulgi.', hits: ['Monster', 'Naughty'] },
  { name: 'WayV – Kun & Xiaojun', type: 'Unit & Sub-unit', debut: 2021, members: 4, color: '#34d399', info: 'Sub-unit WayV berduo.', hits: ['Back To You'] },
  { name: 'NCT DoJaeJung', type: 'Unit & Sub-unit', debut: 2023, members: 6, color: '#c084fc', info: 'Sub-unit vokal Doyoung, Jaehyun & Jungwoo.', hits: ['Perfume'] },

  // ── Proyek khusus ──
  { name: 'SM TOWN', type: 'Proyek Khusus', debut: 1999, members: 0, color: '#e879f9', info: 'Proyek korporat SM yang menyatukan banyak artis dalam satu lagu.', hits: ['Song For You', 'Dear My Family'] },
  { name: 'SM the Ballad', type: 'Proyek Khusus', debut: 2010, members: 8, color: '#93c5fd', info: 'Proyek balada SM dengan vokalis dari berbagai grup.', hits: ['Miss You', 'Breath'] },
  { name: 'Hitchhiker', type: 'Proyek Khusus', debut: 2016, members: 3, color: '#f43f5e', info: 'Proyek SM Station; lagu AROUND & Time terkenal sangat sulit.', hits: ['AROUND', 'Time'] },
  { name: 'nævis', type: 'Proyek Khusus', debut: 2023, members: 3, color: '#67e8f9', info: 'Karakter virtual dari dunia aespa yang ikut merilis lagu.', hits: ['Done'] },
]

export const artistCount = artists.length
