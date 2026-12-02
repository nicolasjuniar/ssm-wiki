// Lagu pilihan: hit populer, lagu klasik, dan lagu dengan chart tersulit.
// Level Hard adalah perkiraan komunitas (skala 1–15) dan dapat berubah setelah update.

export const songTags = ['Semua', 'Populer', 'Tersulit', 'Klasik', 'Era Baru']

const s = (title, artist, album, year, level, tag, note = '') => ({ title, artist, album, year, level, tag, note })

export const songs = [
  // Top 10 tersulit versi komunitas (NamuWiki, 2025)
  s('Saturday Drip', 'NCT DREAM', 'DREAMSCAPE', 2024, 15, 'Tersulit', 'Sering disebut lagu tersulit di SSM.'),
  s('Hero (英雄; Kick It) (Valentino Khan Remix)', 'NCT 127', 'FACT CHECK', 2023, 15, 'Tersulit', 'Remix dengan pola cepat dan padat.'),
  s('AROUND', 'Hitchhiker x TAEYONG', 'SM STATION', 2018, 15, 'Tersulit', 'Chart legendaris yang terkenal kejam.'),
  s('KICK', 'f(x)', 'Red Light', 2014, 15, 'Tersulit', 'Salah satu lagu f(x) paling menantang.'),
  s('Time (feat. SUNNY, HYOYEON, TAEYONG)', 'Hitchhiker', 'SM STATION', 2016, 15, 'Tersulit', 'Notasi rapat dengan tempo tinggi.'),
  s('Badster', 'HYO', 'SM STATION', 2018, 15, 'Tersulit', 'Lagu solo DJ Hyo yang jadi momok pemain.'),
  s('Ridin’ (Will Not Fear Remix)', 'NCT DREAM', 'SM STATION', 2020, 15, 'Tersulit', 'Remix dengan pola hold & tap rapat.'),
  s('YES', 'HYO', 'SM STATION', 2019, 15, 'Tersulit', 'Entry kedua HYO di deretan teratas.'),
  s('Cash Me Out', 'f(x)', '4 Walls', 2015, 15, 'Tersulit', 'Timing ketat dengan banyak perubahan arah.'),
  s('Woof Woof', 'SHINee', 'The Story of Light', 2018, 15, 'Tersulit', 'Salah satu chart SHINee terberat.'),

  // Lagu sulit lainnya
  s('Papi', 'f(x)', 'Red Light', 2014, 14, 'Tersulit', 'Masuk top 10 komunitas di masa lalu.'),
  s('Spit It Out', 'f(x)', 'Red Light', 2014, 14, 'Tersulit', 'Dikenal dengan pola cepat berulang.'),
  s('Step', 'f(x)', 'Pinocchio', 2011, 14, 'Tersulit', 'Tempo tinggi sejak awal lagu.'),
  s('Airplane', 'f(x)', 'Nu ABO', 2010, 13, 'Tersulit', 'Salah satu chart awal f(x) yang sulit.'),
  s('Mirotic', 'TVXQ!', 'Mirotic', 2008, 13, 'Tersulit', 'Klasik TVXQ dengan pola khas.'),
  s('Mr. Taxi', 'Girls’ Generation', 'Mr. Taxi', 2011, 13, 'Tersulit', 'Salah satu lagu SNSD paling menantang.'),
  s('Lucifer', 'SHINee', 'Lucifer', 2010, 13, 'Tersulit', 'Pola elektronik cepat.'),
  s('Neutron', 'NCT 127', 'Fact Check', 2023, 14, 'Tersulit', 'Chart modern dengan densitas tinggi.'),

  // Hit populer
  s('Growl', 'EXO', 'XOXO', 2013, 9, 'Populer', 'Lagu andalan EXO yang jadi favorit banyak pemain.'),
  s('Call Me Baby', 'EXO', 'Exodus', 2015, 10, 'Populer', 'Pola dansa yang mudah dihafal.'),
  s('Love Me Right', 'EXO', 'Exodus', 2015, 10, 'Populer', 'Tempo sedang, cocok untuk latihan.'),
  s('Monster', 'EXO', 'Ex’Act', 2016, 11, 'Populer', 'Pola kuat dengan beat berat.'),
  s('Ko Ko Bop', 'EXO', 'The War', 2017, 9, 'Populer', 'Funky dan nyaman dimainkan.'),
  s('Tempo', 'EXO', 'Don’t Mess Up My Tempo', 2018, 11, 'Populer', 'Koreografi cepat jadi inspirasi chart.'),
  s('Gee', 'Girls’ Generation', 'Gee', 2009, 6, 'Populer', 'Lagu ramah pemula yang ikonik.'),
  s('Genie', 'Girls’ Generation', 'Tell Me Your Wish', 2009, 8, 'Populer', 'Intro legendaris dengan pola teratur.'),
  s('Oh!', 'Girls’ Generation', 'Oh!', 2010, 9, 'Populer', 'Hit up-beat 2010.'),
  s('I Got A Boy', 'Girls’ Generation', 'I Got A Boy', 2013, 12, 'Populer', 'Perubahan tempo yang unik.'),
  s('Sorry Sorry', 'Super Junior', 'Sorry Sorry', 2009, 7, 'Klasik', 'Lagu yang melejitkan Hallyu dan jadi favorit SSM.'),
  s('Mr. Simple', 'Super Junior', 'Mr. Simple', 2011, 8, 'Klasik', 'Pola sederhana dengan beat catchy.'),
  s('Sexy, Free & Single', 'Super Junior', 'Sexy, Free & Single', 2012, 9, 'Klasik', 'Alur lagu energik.'),
  s('Mamacita', 'Super Junior', 'Mamacita', 2014, 10, 'Klasik', 'Pola dance yang stabil.'),
  s('Ring Ding Dong', 'SHINee', '2009, Year Of Us', 2009, 10, 'Klasik', 'Hook legendaris dengan pola khas.'),
  s('Sherlock', 'SHINee', 'Sherlock', 2012, 11, 'Klasik', 'Pola "claustrophobia" yang terkenal.'),
  s('View', 'SHINee', 'Odd', 2015, 11, 'Populer', ' groove house yang menyenangkan.'),
  s('Everybody', 'SHINee', 'Everybody', 2013, 12, 'Populer', 'Pola cepat khas SHINee.'),
  s('Red Flavor', 'Red Velvet', 'Red Velvet Summer Magic', 2017, 9, 'Populer', 'Lagu musim panas yang selalu ramai.'),
  s('Peek-A-Boo', 'Red Velvet', 'Perfect Velvet', 2017, 10, 'Populer', 'Pola dance yang cukup menantang.'),
  s('Bad Boy', 'Red Velvet', 'The Perfect Red Velvet', 2018, 11, 'Populer', 'Beat berat dan pola dinamis.'),
  s('Psycho', 'Red Velvet', 'The ReVe Festival: Finale', 2019, 11, 'Populer', 'Pola sustain yang unik.'),
  s('Russian Roulette', 'Red Velvet', 'Russian Roulette', 2016, 9, 'Populer', 'Hit 2016 dengan pola rapi.'),
  s('Black Mamba', 'aespa', 'Black Mamba', 2020, 9, 'Era Baru', 'Debut aespa yang langsung jadi favorit.'),
  s('Next Level', 'aespa', 'Next Level', 2021, 12, 'Era Baru', 'Pola rapat dengan beat ikonik.'),
  s('Savage', 'aespa', 'Savage', 2021, 11, 'Era Baru', 'Drop beat yang kuat.'),
  s('Girls', 'aespa', 'Girls', 2022, 11, 'Era Baru', 'Aransemen besar dengan banyak pola.'),
  s('Spicy', 'aespa', 'My World', 2023, 10, 'Era Baru', 'Lagu summer dengan groove cepat.'),
  s('Whiplash', 'aespa', 'Whiplash', 2024, 11, 'Era Baru', 'Pola minimalis yang adiktif.'),
  s('Chewing Gum', 'NCT DREAM', 'The First', 2016, 8, 'Populer', 'Lagu debut NCT DREAM.'),
  s('Boom', 'NCT DREAM', 'We Boom', 2019, 12, 'Populer', 'Pola energik dengan beat cepat.'),
  s('Glitch Mode', 'NCT DREAM', 'Glitch Mode', 2022, 12, 'Era Baru', 'Pola glitch yang khas.'),
  s('Fire Truck', 'NCT 127', 'NCT #127', 2016, 11, 'Populer', 'Beat industrial yang khas.'),
  s('Cherry Bomb', 'NCT 127', 'Cherry Bomb', 2017, 12, 'Populer', 'Pola agresif dengan drop.'),
  s('Kick It', 'NCT 127', 'Neo Zone', 2020, 12, 'Populer', 'Salah satu hit terbesar NCT 127.'),
  s('No. 1', 'BoA', 'No. 1', 2002, 7, 'Klasik', 'Lagu klasik BoA yang masih populer.'),
  s('Valenti', 'BoA', 'Valenti', 2003, 8, 'Klasik', 'Hit awal yang ikonik.'),
  s('I', 'Taeyeon', 'My Voice', 2017, 8, 'Populer', 'Ballad dengan dinamika halus.'),
  s('Four Seasons', 'Taeyeon', 'Purpose', 2019, 9, 'Populer', 'Pola lembut dengan bagian klimaks.'),
  s('INVU', 'Taeyeon', 'INVU', 2022, 10, 'Era Baru', 'Groove retro 80-an.'),
  s('Move', 'Taemin', 'Move', 2017, 12, 'Populer', 'Pola androgynous yang terkenal sulit.'),
  s('Get A Guitar', 'RIIZE', 'Get A Guitar', 2023, 8, 'Era Baru', 'Lagu debut RIIZE yang ceria.'),
  s('Love Lee', 'RIIZE', 'Love Lee', 2023, 9, 'Era Baru', 'Lagu musim dingin yang catchy.'),
  s('Step Back', 'GOT the beat', 'Step Back', 2022, 11, 'Era Baru', 'Supergrup vokal dengan beat kuat.'),
  s('La Cha Ta', 'f(x)', 'La Cha Ta', 2009, 5, 'Klasik', 'Salah satu lagu f(x) yang paling ramah pemula.'),
  s('4 Walls', 'f(x)', '4 Walls', 2015, 10, 'Populer', 'Pola deep house yang halus.'),
  s('Electric Shock', 'f(x)', 'Electric Shock', 2012, 10, 'Klasik', 'Pola "electric shock" yang ikonik.'),
]

export const hardestSongs = songs.filter((song) => song.tag === 'Tersulit').slice(0, 10)
