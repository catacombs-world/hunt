// Справочник мобов Catacombs World
// powerRequired — общая мощь колоды для перехода на следующий тир
// powerExact: false — пометка «не точно»
// gradations — 6 градаций: { hp: здоровье, points: очки охоты }

const CATACOMBS_DATA = {
  cycles: [
    {
      id: 1,
      name: "Цикл 1",
      weeks: [
        // ==================== НЕДЕЛЯ 1 ====================
        {
          week: 1,
          type: "hunt",
          name: "Неделя 1",
          tiers: [
            // --- Тир 1 ---
            {
              tier: 1,
              powerRequired: null,
              monsters: [
                {
                  name: "Гризз Визгун",
                  race: "Гоблин",
                  icon: "images/w1_t1_m1.png",
                  gradations: [
                    { hp: 880, points: 5 },
                    { hp: 1760, points: 9 },
                    { hp: 3520, points: 16 },
                    { hp: 7040, points: 29 },
                    { hp: 14080, points: 53 },
                    { hp: 28160, points: 95 },
                  ],
                },
                {
                  name: "Глим Блестун",
                  race: "Гоблин",
                  icon: "images/w1_t1_m2.png",
                  gradations: [
                    { hp: 400, points: 9 },
                    { hp: 800, points: 16 },
                    { hp: 1600, points: 29 },
                    { hp: 3200, points: 53 },
                    { hp: 6400, points: 95 },
                    { hp: 12800, points: 171 },
                  ],
                },
                {
                  name: "Скрим Хитрун",
                  race: "Гоблин",
                  icon: "images/w1_t1_m3.png",
                  gradations: [
                    { hp: 160, points: 7 },
                    { hp: 320, points: 13 },
                    { hp: 640, points: 23 },
                    { hp: 1280, points: 41 },
                    { hp: 2560, points: 74 },
                    { hp: 5120, points: 133 },
                  ],
                },
              ],
            },
            // --- Тир 2 ---
            {
              tier: 2,
              powerRequired: 150000,
              powerExact: true,
              monsters: [
                {
                  name: "Принц Нальверин",
                  race: "Эльф",
                  icon: "images/w1_t2_m1.png",
                  gradations: [
                    { hp: 8000, points: 185 },
                    { hp: 16000, points: 327 },
                    { hp: 32000, points: 577 },
                    null,
                    null,
                    null,
                  ],
                },
                {
                  name: "Морвейн Ар",
                  race: "Эльф",
                  icon: "images/w1_t2_m2.png",
                  gradations: [
                    { hp: 28000, points: 464 },
                    { hp: 57600, points: 820 },
                    null,
                    null,
                    null,
                    null,
                  ],
                },
                {
                  name: "Дрансор",
                  race: "Эльф",
                  icon: "images/w1_t2_m3.png",
                  gradations: [
                    { hp: 9600, points: 221 },
                    { hp: 19200, points: 400 },
                    { hp: 38400, points: 689 },
                    { hp: 76800, points: 1216 },
                    { hp: 153600, points: 2147 },
                    null,
                  ],
                },
              ],
            },
            // --- Тир 3 ---
            {
              tier: 3,
              powerRequired: 1500000,
              powerExact: false,
              monsters: [
                {
                  name: "Ноктара Ведьма",
                  race: "Эльф",
                  icon: "images/w1_t3_m1.png",
                  gradations: [
                    { hp: 225000, points: 8200 },
                    { hp: 450000, points: 13507 },
                    { hp: 900000, points: 22248 },
                    { hp: 1800000, points: 36647 },
                    { hp: 3600000, points: 60364 },
                    { hp: 7200000, points: 99431 },
                  ],
                },
                {
                  name: "Тиранс Жёлтоглазый",
                  race: "Эльф",
                  icon: "images/w1_t3_m2.png",
                  gradations: [
                    { hp: 275000, points: 6900 },
                    { hp: 550000, points: 11366 },
                    { hp: 1100000, points: 18721 },
                    { hp: 2200000, points: 30837 },
                    { hp: 4400000, points: 50794 },
                    { hp: 8800000, points: 83668 },
                  ],
                },
                {
                  name: "Зарек Мрачный",
                  race: "Эльф",
                  icon: "images/w1_t3_m3.png",
                  gradations: [
                    { hp: 200000, points: 5790 },
                    { hp: 400000, points: 9537 },
                    { hp: 800000, points: 15709 },
                    { hp: 1600000, points: 25876 },
                    null,
                    { hp: 6400000, points: 70208 },
                  ],
                },
              ],
            },
            // --- Тир 4 ---
            {
              tier: 4,
              powerRequired: null,
              monsters: [
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
              ],
            },
          ],
          eliteHeroes: [],
          bigBosses: [],
          cannons: [],
          personalBoss: null,
        },

        // ==================== НЕДЕЛЯ 2 ====================
        {
          week: 2,
          type: "hunt",
          name: "Неделя 2",
          tiers: [
            // --- Тир 1 ---
            {
              tier: 1,
              powerRequired: null,
              monsters: [
                {
                  name: "Зиб",
                  race: "—",
                  icon: "images/w2_t1_m1.png",
                  gradations: [
                    { hp: 240, points: 6 },
                    { hp: 480, points: 11 },
                    { hp: 960, points: 19 },
                    { hp: 1920, points: 35 },
                    { hp: 3840, points: 63 },
                    { hp: 7680, points: 114 },
                  ],
                },
                {
                  name: "Векс",
                  race: "—",
                  icon: "images/w2_t1_m2.png",
                  gradations: [
                    { hp: 520, points: 8 },
                    { hp: 1040, points: 14 },
                    { hp: 2080, points: 26 },
                    { hp: 4160, points: 47 },
                    { hp: 8320, points: 84 },
                    { hp: 16640, points: 152 },
                  ],
                },
                {
                  name: "Сквиз",
                  race: "—",
                  icon: "images/w2_t1_m3.png",
                  gradations: [
                    { hp: 1040, points: 10 },
                    { hp: 2080, points: 18 },
                    { hp: 4160, points: 32 },
                    { hp: 8320, points: 59 },
                    { hp: 16640, points: 106 },
                    { hp: 33280, points: 190 },
                  ],
                },
              ],
            },
            // --- Тир 2 ---
            {
              tier: 2,
              powerRequired: 150000,
              powerExact: true,
              monsters: [
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
              ],
            },
            // --- Тир 3 ---
            {
              tier: 3,
              powerRequired: 1500000,
              powerExact: false,
              monsters: [
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
              ],
            },
            // --- Тир 4 ---
            {
              tier: 4,
              powerRequired: null,
              monsters: [
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
              ],
            },
          ],
          eliteHeroes: [],
          bigBosses: [],
          cannons: [],
          personalBoss: null,
        },

        // ==================== НЕДЕЛЯ 3 ====================
        {
          week: 3,
          type: "hunt",
          name: "Неделя 3",
          tiers: [
            // --- Тир 1 ---
            {
              tier: 1,
              powerRequired: null,
              monsters: [
                {
                  name: "Глот",
                  race: "—",
                  icon: "images/w3_t1_m1.png",
                  gradations: [
                    { hp: 200, points: 8 },
                    { hp: 400, points: 14 },
                    { hp: 800, points: 26 },
                    { hp: 1600, points: 47 },
                    { hp: 3200, points: 84 },
                    { hp: 6400, points: 152 },
                  ],
                },
                {
                  name: "Буль",
                  race: "—",
                  icon: "images/w3_t1_m2.png",
                  gradations: [
                    { hp: 1000, points: 12 },
                    { hp: 2000, points: 22 },
                    { hp: 4000, points: 39 },
                    { hp: 8000, points: 70 },
                    { hp: 16000, points: 127 },
                    { hp: 32000, points: 228 },
                  ],
                },
                {
                  name: "Мим",
                  race: "—",
                  icon: "images/w3_t1_m3.png",
                  gradations: [
                    { hp: 440, points: 10 },
                    { hp: 880, points: 18 },
                    { hp: 1760, points: 32 },
                    { hp: 3520, points: 59 },
                    { hp: 7040, points: 106 },
                    { hp: 14400, points: 190 },
                  ],
                },
              ],
            },
            // --- Тир 2 ---
            {
              tier: 2,
              powerRequired: 150000,
              powerExact: true,
              monsters: [
                {
                  name: "Ззарк",
                  race: "—",
                  icon: "images/w3_t2_m1.png",
                  gradations: [
                    { hp: 8400, points: 250 },
                    { hp: 16800, points: 441 },
                    { hp: 33600, points: 779 },
                    { hp: 67200, points: 1376 },
                    { hp: 134400, points: 2428 },
                    { hp: 268800, points: 4287 },
                  ],
                },
                {
                  name: "Музз",
                  race: "—",
                  icon: "images/w3_t2_m2.png",
                  gradations: [
                    { hp: 8800, points: 210 },
                    { hp: 17600, points: 371 },
                    { hp: 35200, points: 654 },
                    { hp: 70400, points: 1155 },
                    { hp: 140800, points: 2040 },
                    { hp: 281600, points: 3601 },
                  ],
                },
                {
                  name: "Бззур",
                  race: "—",
                  icon: "images/w3_t2_m3.png",
                  gradations: [
                    { hp: 11000, points: 290 },
                    { hp: 22000, points: 512 },
                    { hp: 44000, points: 904 },
                    { hp: 88000, points: 1596 },
                    { hp: 176000, points: 2817 },
                    { hp: 352000, points: 4973 },
                  ],
                },
              ],
            },
            // --- Тир 3 ---
            {
              tier: 3,
              powerRequired: 1500000,
              powerExact: false,
              monsters: [
                {
                  name: "Веспар",
                  race: "—",
                  icon: "images/w3_t3_m1.png",
                  gradations: [
                    { hp: 390000, points: 9883 },
                    null,
                    null,
                    { hp: 3120000, points: 44169 },
                    { hp: 6240000, points: 72754 },
                    null,
                  ],
                },
                {
                  name: "Арксион",
                  race: "—",
                  icon: "images/w3_t3_m2.png",
                  gradations: [
                    null,
                    null,
                    null,
                    { hp: 1960000, points: 32178 },
                    { hp: 3920000, points: 53003 },
                    { hp: 7840000, points: 87305 },
                  ],
                },
                {
                  name: "Скорт",
                  race: "—",
                  icon: "images/w3_t3_m3.png",
                  gradations: [
                    { hp: 260000, points: 8600 },
                    { hp: 520000, points: 14166 },
                    null,
                    { hp: 2080000, points: 38435 },
                    { hp: 4160000, points: 63309 },
                    null,
                  ],
                },
              ],
            },
            // --- Тир 4 ---
            {
              tier: 4,
              powerRequired: null,
              monsters: [
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
              ],
            },
          ],
          eliteHeroes: [],
          bigBosses: [],
          cannons: [],
          personalBoss: null,
        },

        // ==================== НЕДЕЛЯ 4 ====================
        {
          week: 4,
          type: "hunt",
          name: "Неделя 4",
          tiers: [
            // --- Тир 1 ---
            {
              tier: 1,
              powerRequired: null,
              monsters: [
                {
                  name: "Ратуль Безумный",
                  race: "—",
                  icon: "images/w4_t1_m1.png",
                  gradations: [
                    { hp: 280, points: 7 },
                    { hp: 560, points: 13 },
                    { hp: 1120, points: 23 },
                    null,
                    null,
                    null,
                  ],
                },
                {
                  name: "Ратуль Разрушитель",
                  race: "—",
                  icon: "images/w4_t1_m2.png",
                  gradations: [
                    null,
                    null,
                    { hp: 800, points: 16 },
                    { hp: 1600, points: 29 },
                    null,
                    null,
                  ],
                },
                {
                  name: "Ратуль Гнилец",
                  race: "—",
                  icon: "images/w4_t1_m3.png",
                  gradations: [
                    null,
                    null,
                    { hp: 3200, points: 36 },
                    null,
                    null,
                    null,
                  ],
                },
              ],
            },
            // --- Тир 2 ---
            {
              tier: 2,
              powerRequired: 150000,
              powerExact: true,
              monsters: [
                {
                  name: "Фырк",
                  race: "Дракон",
                  icon: "images/w4_t2_m1.png",
                  gradations: [
                    { hp: 8800, points: 240 },
                    { hp: 17600, points: 424 },
                    { hp: 35200, points: 748 },
                    { hp: 70400, points: 1321 },
                    { hp: 140800, points: 2331 },
                    { hp: 281600, points: 4116 },
                  ],
                },
                {
                  name: "Дракси",
                  race: "Дракон",
                  icon: "images/w4_t2_m2.png",
                  gradations: [
                    { hp: 9600, points: 200 },
                    { hp: 19200, points: 353 },
                    { hp: 38400, points: 623 },
                    { hp: 76800, points: 1100 },
                    { hp: 153600, points: 1943 },
                    { hp: 307200, points: 3430 },
                  ],
                },
                {
                  name: "Загрих",
                  race: "Дракон",
                  icon: "images/w4_t2_m3.png",
                  gradations: [
                    { hp: 13000, points: 280 },
                    { hp: 26000, points: 494 },
                    { hp: 52000, points: 873 },
                    { hp: 104000, points: 1541 },
                    { hp: 208000, points: 2720 },
                    { hp: 416000, points: 4802 },
                  ],
                },
              ],
            },
            // --- Тир 3 ---
            {
              tier: 3,
              powerRequired: 1500000,
              powerExact: false,
              monsters: [
                {
                  name: "Хазмор спокойный",
                  race: "—",
                  icon: "images/w4_t3_m1.png",
                  gradations: [
                    { hp: 390000, points: 9883 },
                    null,
                    null,
                    { hp: 2960000, points: 42697 },
                    null,
                    null,
                  ],
                },
                {
                  name: "Вирокс болотный",
                  race: "—",
                  icon: "images/w4_t3_m2.png",
                  gradations: [
                    null,
                    null,
                    { hp: 2000000, points: 42690 },
                    { hp: 4000000, points: 51531 },
                    null,
                    null,
                  ],
                },
                {
                  name: "Токсар обжора",
                  race: "—",
                  icon: "images/w4_t3_m3.png",
                  gradations: [
                    null,
                    null,
                    null,
                    { hp: 740000, points: 22520 },
                    { hp: 1480000, points: 37094 },
                    null,
                  ],
                },
              ],
            },
            // --- Тир 4 ---
            {
              tier: 4,
              powerRequired: null,
              monsters: [
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
              ],
            },
          ],
          eliteHeroes: [],
          bigBosses: [],
          cannons: [],
          personalBoss: null,
        },

        // ==================== НЕДЕЛЯ 5 ====================
        {
          week: 5,
          type: "hunt",
          name: "Неделя 5",
          tiers: [
            // --- Тир 1 ---
            {
              tier: 1,
              powerRequired: null,
              monsters: [
                {
                  name: "Игнир Хищник",
                  race: "—",
                  icon: "images/w5_t1_m1.png",
                  gradations: [
                    { hp: 320, points: 5 },
                    { hp: 640, points: 9 },
                    { hp: 1280, points: 16 },
                    { hp: 2560, points: 29 },
                    { hp: 5120, points: 53 },
                    null,
                  ],
                },
                {
                  name: "Фростер Ядовитый",
                  race: "—",
                  icon: "images/w5_t1_m2.png",
                  gradations: [
                    null,
                    { hp: 1120, points: 9 },
                    { hp: 2240, points: 16 },
                    { hp: 4480, points: 29 },
                    { hp: 8960, points: 53 },
                    { hp: 17920, points: 95 },
                  ],
                },
                {
                  name: "Веномир Изумрудный",
                  race: "—",
                  icon: "images/w5_t1_m3.png",
                  gradations: [
                    { hp: 480, points: 7 },
                    { hp: 960, points: 13 },
                    { hp: 1920, points: 23 },
                    { hp: 3840, points: 41 },
                    { hp: 7680, points: 74 },
                    null,
                  ],
                },
              ],
            },
            // --- Тир 2 ---
            {
              tier: 2,
              powerRequired: 150000,
              powerExact: true,
              monsters: [
                {
                  name: "Пикси Хлопушка",
                  race: "Дварф",
                  icon: "images/w5_t2_m1.png",
                  gradations: [
                    { hp: 9200, points: 185 },
                    { hp: 18400, points: 327 },
                    { hp: 36800, points: 577 },
                    { hp: 73600, points: 1018 },
                    { hp: 147200, points: 1797 },
                    { hp: 294400, points: 3172 },
                  ],
                },
                {
                  name: "Зизи Винтик",
                  race: "Дварф",
                  icon: "images/w5_t2_m2.png",
                  gradations: [
                    { hp: 10400, points: 221 },
                    { hp: 20800, points: 390 },
                    { hp: 41600, points: 689 },
                    { hp: 83200, points: 1216 },
                    { hp: 166400, points: 2147 },
                    { hp: 332800, points: 3790 },
                  ],
                },
                {
                  name: "Энни Чудачка",
                  race: "Дварф",
                  icon: "images/w5_t2_m3.png",
                  gradations: [
                    { hp: 11800, points: 263 },
                    { hp: 20800, points: 390 },
                    { hp: 45600, points: 820 },
                    { hp: 91200, points: 1447 },
                    { hp: 182400, points: 2555 },
                    { hp: 364800, points: 4510 },
                  ],
                },
              ],
            },
            // --- Тир 3 ---
            {
              tier: 3,
              powerRequired: 1500000,
              powerExact: false,
              monsters: [
                {
                  name: "Гуннар Пивовар",
                  race: "Дварф",
                  icon: "images/w5_t3_m1.png",
                  gradations: [
                    { hp: 210000, points: 8200 },
                    { hp: 420000, points: 13507 },
                    { hp: 840000, points: 22248 },
                    { hp: 1680000, points: 36647 },
                    { hp: 3360000, points: 60364 },
                    { hp: 6720000, points: 99431 },
                  ],
                },
                {
                  name: "Хельга Хохотушка",
                  race: "Дварф",
                  icon: "images/w5_t3_m2.png",
                  gradations: [
                    { hp: 235000, points: 6900 },
                    { hp: 470000, points: 11366 },
                    { hp: 940000, points: 18721 },
                    { hp: 1880000, points: 30837 },
                    { hp: 3760000, points: 50794 },
                    { hp: 7520000, points: 83668 },
                  ],
                },
                {
                  name: "Брок Весельчак",
                  race: "Дварф",
                  icon: "images/w5_t3_m3.png",
                  gradations: [
                    { hp: 220000, points: 5790 },
                    { hp: 440000, points: 9537 },
                    { hp: 880000, points: 15709 },
                    { hp: 1760000, points: 25876 },
                    { hp: 3520000, points: 42623 },
                    { hp: 7040000, points: 70208 },
                  ],
                },
              ],
            },
            // --- Тир 4 ---
            {
              tier: 4,
              powerRequired: null,
              monsters: [
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
                {
                  name: "Нет данных",
                  race: "—",
                  icon: null,
                  gradations: [null, null, null, null, null, null],
                },
              ],
            },
          ],
          eliteHeroes: [],
          bigBosses: [],
          cannons: [],
          personalBoss: null,
        },
        // ==================== КОНЕЦ НЕДЕЛИ 5 ====================
      ],
    },
  ],
};
