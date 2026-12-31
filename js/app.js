'use strict';


    const ICONS = {
      pin: '<svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
      phone: '<svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
      mail: '<svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
    };

    const CITY_WASTE_URL = 'https://www.brumov-bylnice.cz/cs/mesto/odpadove-hospodarstvi/harmonogram-svozu-smesneho-komunalniho-odpadu-2027/';
    const CITY_PHONE = '+420 577 305 114';
    const STORAGE_KEY = 'svoz-odpadu-brumov-bylnice-2027-adresa-v2';
    const OLD_STORAGE_KEY = 'svoz-odpadu-brumov-bylnice-2027-adresa';

    /*
      schedule: odd = lichý pátek, even = sudý pátek, weekly = každý pátek,
      unassigned = není v harmonogramu.
      rule.special obsahuje bytové domy, jejichž termín se liší od ostatních adres v ulici.
    */
    const street = (name, part, schedule, aliases = [], rule = null) => ({ name, part, schedule, aliases, rule });
    const special = (numbers, schedule) => ({ numbers, schedule });

    const STREETS = [
      street('1. května', 'Brumov / Bylnice', 'even', [], {
        requiresCp: true,
        special: [special([1104], 'weekly')]
      }),
      street('Amálie Kutinové', 'Brumov', 'odd', ['Am. Kutinové', 'A. Kutinové'], {
        requiresCp: true,
        special: [special([675], 'weekly')]
      }),
      street('Blizákovce', 'Bylnice', 'odd', ['Blízákovce']),
      street('Březová', 'Brumov', 'odd'),
      street('Bylničky', 'Bylnice', 'unassigned'),
      street('Čeňka Kramoliše', 'Brumov', 'odd', ['Č. Kramoliše']),
      street('Čertoryje', 'Brumov', 'unassigned'),
      street('Díly', 'Bylnice', 'unassigned'),
      street('Drahy', 'Brumov', 'unassigned'),
      street('Družba', 'Brumov', 'unassigned', [], {
        requiresCp: true,
        special: [
          special([[1190, 1197], [1203, 1211], 1213, 1214], 'weekly'),
          special([1198, 1199, 1220, 1225], 'even')
        ]
      }),
      street('Dubník', 'Brumov', 'unassigned'),
      street('Důbrava', 'lokalita', 'unassigned'),
      street('Františka Louckého', 'Brumov', 'odd', ['Fr. Louckého', 'F. Louckého']),
      street('Hildy Synkové', 'Brumov', 'odd', ['H. Synkové']),
      street('Hliníky', 'Bylnice', 'odd'),
      street('Hložec', 'Brumov', 'unassigned'),
      street('Hluboče', 'Bylnice', 'unassigned'),
      street('Hodňov', 'Brumov', 'unassigned'),
      street('Holý vrch', 'Brumov', 'unassigned'),
      street('Hrbáč', 'Brumov / Bylnice', 'odd'),
      street('Hůrka', 'Brumov', 'unassigned'),
      street('Chaloupky', 'Bylnice', 'even'),
      street('Jana Středovského', 'Brumov', 'odd', ['J. Středovského']),
      street('Josefa Polácha', 'Brumov', 'odd', ['Jos. Polácha', 'J. Polácha']),
      street('Kamenec', 'Brumov', 'odd'),
      street('Kloboucká', 'Brumov', 'odd'),
      street('Kopec', 'Brumov', 'odd'),
      street('Křekovská', 'lokalita', 'unassigned'),
      street('Lůčky', 'Bylnice', 'even'),
      street('Mlýnská', 'Brumov', 'odd'),
      street('Mýto', 'Bylnice', 'even', [], {
        requiresCp: true,
        special: [special([180], 'weekly')]
      }),
      street('Na Poříčí', 'Bylnice', 'even'),
      street('Na Vyhlídce', 'Brumov', 'odd'),
      street('Nad Kouty', 'Brumov', 'unassigned'),
      street('Nádražní', 'Brumov', 'odd'),
      street('Nedašovská', 'lokalita', 'unassigned'),
      street('Ondrůchová', 'Bylnice', 'unassigned'),
      street('Pilařská', 'Bylnice', 'even'),
      street('Pivovarská', 'Brumov', 'odd'),
      street('Pluskalova', 'Brumov', 'odd', ['Pluskalová']),
      street('Pod Hradiskem', 'lokalita', 'unassigned'),
      street('Podzámčí', 'Brumov', 'odd'),
      street('Polanka', 'lokalita', 'unassigned'),
      street('Rozkvět', 'Brumov', 'unassigned', [], {
        requiresCp: true,
        special: [
          special([705, 706, [709, 717]], 'weekly'),
          special([[701, 704], 707, 708], 'even')
        ]
      }),
      street('Říky', 'Bylnice', 'even'),
      street('Sidonie', 'místní část', 'even'),
      street('Slunečná', 'Bylnice', 'odd'),
      street('Svárov', 'Bylnice', 'even'),
      street('Svatý Štěpán', 'místní část', 'even'),
      street('Široká', 'Bylnice', 'even', [], {
        requiresCp: true,
        special: [special([146], 'weekly')]
      }),
      street('Školní', 'Brumov', 'odd', [], {
        requiresCp: true,
        special: [special([987, 988, [1200, 1202]], 'even')]
      }),
      street('Tarandové', 'Brumov', 'unassigned'),
      street('U Dráhy', 'Bylnice', 'even'),
      street('U Koupaliště', 'lokalita', 'unassigned'),
      street('U Vodárny', 'Brumov', 'odd'),
      street('Uhlové', 'Brumov', 'odd'),
      street('Vlára', 'Sidonie', 'unassigned', ['Sidonie Vlára'], {
        requiresCp: false,
        special: [special([9], 'even')]
      }),
      street('Vlárská', 'Bylnice', 'odd', [], {
        requiresCp: true,
        special: [special([288], 'weekly')]
      }),
      street('Zahrady', 'Bylnice', 'even'),
      street('Zahrádky', 'Bylnice', 'even'),
      street('Záhumení', 'Bylnice', 'even'),
      street('Zápotočí', 'Brumov', 'odd'),
      street('Zátiší', 'Brumov', 'odd')
    ];

    const HOLIDAYS_2027 = new Map([
      ['2027-01-01', 'Nový rok'],
      ['2027-03-26', 'Velký pátek'],
      ['2027-03-29', 'Velikonoční pondělí'],
      ['2027-05-01', 'Svátek práce'],
      ['2027-05-08', 'Den vítězství'],
      ['2027-07-05', 'Den slovanských věrozvěstů Cyrila a Metoděje'],
      ['2027-07-06', 'Den upálení mistra Jana Husa'],
      ['2027-09-28', 'Den české státnosti'],
      ['2027-10-28', 'Den vzniku samostatného československého státu'],
      ['2027-11-17', 'Den boje za svobodu a demokracii'],
      ['2027-12-24', 'Štědrý den'],
      ['2027-12-25', '1. svátek vánoční'],
      ['2027-12-26', '2. svátek vánoční']
    ]);

    const OSM_ROADS = [["Mýto","primary",[[960,1560],[976,1507]]],["","primary",[[2244,4374],[2274,4357]]],["","primary",[[2274,4357],[2298,4339]]],["","secondary",[[98,1784],[144,1785]]],["","secondary",[[144,1785],[273,1790],[340,1776],[405,1742],[504,1659]]],["","secondary",[[504,1659],[531,1634]]],["Mýto","secondary",[[531,1634],[646,1504],[676,1498],[766,1516]]],["","tertiary",[[2251,4715],[2235,4726]]],["","tertiary",[[4049,6502],[4102,6468]]],["Družba","residential",[[1544,459],[1756,460]]],["Družba","residential",[[1386,869],[1410,844],[1628,856]]],["Říky","residential",[[1386,869],[1321,979],[1232,1057],[1101,1226],[1053,1254],[941,1267],[932,1283]]],["Zahrady","residential",[[932,1283],[999,1371],[1049,1411]]],["1. května","residential",[[1650,798],[1626,921],[1572,1021],[1392,1234]]],["Záhumení","residential",[[1059,1401],[1111,1431],[1234,1473]]],["Školní","residential",[[1588,286],[1608,62]]],["Družba","residential",[[1620,290],[1588,286],[1538,465],[1539,849]]],["Družba","residential",[[1620,290],[1637,378],[1638,460]]],["","residential",[[1762,320],[1824,309]]],["J. Středovského","residential",[[1927,267],[1908,365],[1837,345],[1824,309],[1852,154]]],["J. Středovského","residential",[[1975,275],[1880,259]]],["Školní","residential",[[1544,101],[1724,122]]],["H. Synkové","residential",[[1668,-72],[1621,-72]]],["Podzámčí","residential",[[1629,-268],[1605,-276],[1604,-307]]],["Lůčky","residential",[[937,1995],[536,1867]]],["Pilařská","residential",[[886,2078],[865,2204],[468,2059]]],["Na Poříčí","residential",[[557,2093],[665,1768]]],["U Dráhy","residential",[[654,1805],[952,1919]]],["Hliníky","residential",[[1019,1593],[1140,1592],[1207,1552]]],["Hliníky","residential",[[1006,1511],[1223,1555],[1356,1617],[1430,1603],[1479,1616],[1552,1593]]],["Zahrádky","residential",[[706,1621],[872,1660]]],["Mýto","residential",[[994,1481],[981,1474],[966,1486]]],["","residential",[[950,1498],[972,1514]]],["","residential",[[916,1525],[917,1555]]],["Zahrady","residential",[[982,1351],[940,1397]]],["Záhumení","residential",[[1297,1364],[1245,1395],[1198,1460]]],["","residential",[[1122,1435],[1136,1412]]],["Záhumení","residential",[[1297,1364],[1275,1431],[1189,1518]]],["Hliníky","residential",[[1298,1676],[1206,1607],[1240,1568]]],["Hliníky","residential",[[1349,1689],[1322,1652],[1337,1609]]],["Chaloupky","residential",[[1306,1210],[1403,1239],[1462,1296]]],["Hrbáč","residential",[[1903,829],[1822,762],[1780,760]]],["Č. Kramoliše","residential",[[1700,16],[1879,87],[1987,110]]],["Fr. Louckého","residential",[[1719,-24],[1732,-53]]],["H. Synkové","residential",[[1666,-96],[1681,-114],[1691,-180],[1644,-196]]],["Hodňov","residential",[[2273,-60],[2205,-63],[2171,-50],[2067,-42],[2016,-50]]],["Kopec","residential",[[1844,-99],[1890,-97],[1920,-109]]],["Drahy","residential",[[1908,-225],[1886,-223]]],["Am. Kutinové","residential",[[2005,-352],[2009,-455],[2028,-531]]],["Zátiší","residential",[[2049,-600],[2429,-548]]],["U Vodárny","residential",[[2399,-488],[2439,-583],[2426,-638]]],["Mlýnská","residential",[[2384,-723],[2305,-690],[2103,-696]]],["","residential",[[1960,-623],[1905,-664]]],["Na Vyhlídce","residential",[[1874,-673],[1853,-729],[1796,-765],[1677,-735],[1482,-812]]],["Na Vyhlídce","residential",[[1602,-691],[1654,-742]]],["Na Vyhlídce","residential",[[1691,-683],[1710,-687],[1757,-731],[1766,-764]]],["Na Vyhlídce","residential",[[1715,-643],[1771,-689],[1816,-756]]],["Uhlové","residential",[[1853,-729],[1801,-810],[1738,-853]]],["Uhlové","residential",[[1783,-829],[1797,-860],[1873,-803]]],["Uhlové","residential",[[1876,-834],[1871,-778]]],["Uhlové","residential",[[1925,-830],[1876,-834],[1836,-919],[1821,-920]]],["H. Synkové","residential",[[1621,-72],[1628,-126]]],["Březová","residential",[[1519,8],[1366,63],[1338,94],[1333,143],[1315,164],[1193,246],[1033,297],[951,343],[866,348],[801,322],[387,2],[256,-60],[137,-193],[29,-281],[-68,-333],[-243,-365]]],["Pivovarská","residential",[[1551,-69],[1534,-29]]],["","residential",[[1753,5592],[1741,5540],[1767,5494]]],["Podzámčí","residential",[[1604,-307],[1597,-310]]],["Vlárská","residential",[[1081,2367],[1044,2428],[1006,2429]]],["","residential",[[1560,5450],[1668,5427],[1740,5427],[1763,5439]]],["","residential",[[1668,5427],[1685,5348]]],["Pivovarská","residential",[[1534,-29],[1519,8]]],["Vlárská","residential",[[1524,2948],[1592,3076]]],["","residential",[[1543,2988],[1534,2993]]],["Svárov","residential",[[1509,1023],[1468,1070]]],["Svárov","residential",[[1509,1023],[1554,959]]],["","residential",[[1768,-1328],[1933,-1308]]],["Zahrádky","residential",[[932,1283],[868,1328],[846,1408]]],["","residential",[[1592,3076],[1586,3091]]],["","residential",[[1030,1432],[1043,1441],[1069,1408]]],["","primary",[[3993,6397],[3944,6299],[3934,6239]]],["Podzámčí","residential",[[1572,-395],[1568,-477],[1541,-502],[1518,-482],[1494,-371],[1480,-351],[1443,-336]]],["Podzámčí","residential",[[1597,-310],[1583,-317]]],["Kloboucká","primary",[[1750,-511],[1757,-537]]],["Kloboucká","primary",[[1757,-537],[1781,-587],[1903,-714],[1925,-830]]],["Kloboucká","primary",[[1655,-266],[1699,-319],[1749,-506]]],["H. Synkové","primary",[[1677,-74],[1637,-173]]],["","residential",[[6419,3877],[6417,3881]]],["","tertiary",[[5611,5121],[5614,5118]]],["","tertiary",[[6012,4281],[6061,4209],[6112,4101]]],["","tertiary",[[5714,4961],[5965,4806],[5973,4755],[5963,4651]]],["","primary",[[4004,6416],[3993,6397]]],["","tertiary",[[6126,4090],[6164,4053]]],["","tertiary",[[5963,4651],[5963,4639]]],["","tertiary",[[5711,4965],[5714,4961]]],["","primary",[[4008,6423],[4004,6416]]],["","tertiary",[[6112,4101],[6119,4095]]],["","residential",[[6583,3699],[6557,3733],[6465,3785],[6419,3877]]],["","residential",[[6681,3575],[6586,3696]]],["","residential",[[6586,3696],[6583,3699]]],["","residential",[[6417,3881],[6389,3944],[6336,4010],[6164,4053]]],["","tertiary",[[5614,5118],[5674,5041],[5711,4965]]],["","primary",[[1014,1743],[1017,1723]]],["Mýto","primary",[[1017,1723],[1031,1609],[960,1560]]],["Vlárská","primary",[[1586,3091],[1471,2860],[1447,2715],[1372,2637]]],["Kloboucká","primary",[[1925,-830],[1950,-1184],[1874,-1711]]],["Na Vyhlídce","residential",[[1652,-682],[1709,-739]]],["","primary",[[1874,-1711],[1824,-2040],[1729,-2287],[1700,-2429],[1638,-2585]]],["Kopec","residential",[[1853,-142],[1847,-202]]],["Kopec","residential",[[1828,-70],[1846,-104],[1840,-131],[1853,-142],[1920,-109],[2055,-110]]],["Nádražní","residential",[[2666,-505],[2590,-458],[2379,-377],[2357,-376],[2321,-401]]],["Nádražní","residential",[[2345,-405],[2342,-384]]],["Rozkvět","residential",[[2135,-432],[2139,-365]]],["Rozkvět","residential",[[2057,-432],[2062,-354]]],["Rozkvět","residential",[[2099,-430],[2103,-358]]],["Rozkvět","residential",[[2008,-433],[2211,-437]]],["Hůrka","residential",[[1802,159],[1778,317]]],["Blizákovce","residential",[[2066,1633],[1822,1523],[1773,1456],[1685,1431]]],["Bylničky","residential",[[3357,1770],[3316,1796],[3174,1845],[3027,1834],[2962,1818],[2744,1849],[2659,1831],[2518,1771],[2453,1764],[2391,1728],[2308,1723],[2241,1742],[2170,1734],[2111,1694],[2066,1633]]],["","residential",[[1462,1296],[1482,1311]]],["Hrbáč","residential",[[1685,1431],[1643,1409],[1634,1391],[1523,1307]]],["Hrbáč","residential",[[1482,1311],[1519,1310],[1600,1236],[1835,771]]],["Hliníky","residential",[[1006,1511],[1000,1505]]],["Hliníky","residential",[[1000,1505],[985,1494]]],["Záhumení","residential",[[1392,1234],[1297,1364]]],["Mýto","secondary",[[766,1516],[798,1523]]],["Mýto","secondary",[[798,1523],[960,1560]]],["Pilařská","residential",[[729,1509],[741,1549],[609,1684],[507,1861],[425,2044],[387,2086]]],["Svárov","primary",[[1306,1210],[1416,1104],[1468,1070]]],["Mýto","residential",[[609,1684],[549,1718],[485,1851]]],["Zahrádky","residential",[[641,1676],[536,1867]]],["Zahrady","residential",[[879,1126],[927,1211],[915,1250]]],["Vlárská","residential",[[1011,1990],[984,1866]]],["Vlárská","residential",[[1442,2705],[1472,2743],[1474,2775],[1462,2786]]],["Zahrady","residential",[[879,1126],[792,1079]]],["Vlárská","residential",[[1462,2804],[1493,2881],[1529,2881]]],["Široká","primary",[[1049,1411],[1306,1210]]],["1. května","primary",[[1536,1046],[1563,1020],[1602,941],[1641,817],[1723,657],[1747,572],[1762,320],[1698,-3]]],["Hodňov","residential",[[1814,-57],[1765,-60]]],["H. Synkové","residential",[[1569,-70],[1551,-69]]],["Pluskalova","residential",[[1534,-29],[1482,-28],[1454,2],[1439,1],[1421,-79],[1314,-324]]],["Pilařská","residential",[[482,2294],[510,2245],[718,2151]]],["Vlárská","primary",[[1081,2367],[945,2179],[926,2116],[928,2063]]],["Vlárská","primary",[[928,2063],[947,1935],[998,1836],[1014,1743]]],["","unclassified",[[1003,4873],[879,4897],[717,4959],[579,5054],[516,5064],[493,5040]]],["","tertiary",[[2229,4735],[2210,4775]]],["","tertiary",[[2210,4775],[2003,5208],[1953,5254],[1883,5365],[1789,5424]]],["","primary",[[2251,4715],[2176,4558],[2165,4501],[2192,4419],[2244,4374]]],["Hodňov","residential",[[1999,-54],[1927,-73],[1828,-70]]],["Hodňov","residential",[[2016,-50],[1999,-54]]],["Hrbáč","residential",[[1780,760],[1759,749]]],["Hrbáč","residential",[[1759,749],[1694,716]]],["","residential",[[1759,417],[1851,435],[1898,485],[1990,527]]],["Podzámčí","residential",[[1604,-307],[1632,-417]]],["Podzámčí","residential",[[1443,-336],[1425,-329],[1430,-318]]],["","tertiary",[[5199,5538],[5335,5336],[5450,5265],[5611,5121]]],["","residential",[[5626,5137],[5615,5133]]],["","residential",[[5615,5133],[5605,5127]]],["","residential",[[5689,5070],[5626,5137]]],["","tertiary",[[2569,-520],[2695,-569],[2766,-671],[2826,-722],[2899,-752],[2946,-807],[3006,-944],[3057,-998]]],["Chaloupky","residential",[[1397,1228],[1484,1279],[1509,1246]]],["Jos. Polácha","tertiary",[[1657,-257],[1762,-225]]],["Kamenec","residential",[[1602,-528],[1649,-492],[1758,-540]]],["Podzámčí","residential",[[1727,-505],[1749,-506]]],["Slunečná","residential",[[1634,1391],[1651,1402],[1658,1393],[1806,1134]]],["Slunečná","residential",[[1763,1076],[1743,1080],[1650,1266]]],["Slunečná","residential",[[1777,1119],[1842,1152]]],["Slunečná","residential",[[1593,1246],[1715,1296]]],["Svárov","primary",[[1468,1070],[1536,1046]]],["Zápotočí","residential",[[3258,-1258],[3316,-1218]]],["","tertiary",[[4651,6108],[4716,6096],[4982,5914],[5086,5821],[5169,5772],[5182,5742],[5198,5553]]],["H. Synkové","residential",[[1630,-142],[1637,-173]]],["Hodňov","residential",[[1761,-65],[1738,-83]]],["","residential",[[1521,29],[1452,64]]],["","tertiary",[[3258,-1258],[3278,-1349],[3328,-1455],[3418,-1572],[3478,-1693],[3617,-1851]]],["Fr. Louckého","residential",[[1734,-63],[1765,-193],[1762,-225]]],["Jos. Polácha","tertiary",[[1762,-225],[1840,-303],[1930,-344],[2103,-358],[2406,-418],[2486,-458],[2569,-520]]],["H. Synkové","primary",[[1637,-173],[1643,-253]]],["H. Synkové","residential",[[1615,-72],[1569,-70]]],["Pivovarská","residential",[[1519,8],[1517,102],[1485,180]]],["Březová","residential",[[-243,-365],[-272,-362]]],["","tertiary",[[3233,-1186],[3258,-1208],[3258,-1258]]],["H. Synkové","residential",[[1630,-142],[1644,-146]]],["","secondary",[[-468,1843],[-120,1794],[98,1784]]],["","primary",[[2298,4339],[2336,4287],[2350,4238]]],["","primary",[[2350,4238],[2335,4125],[2277,4044],[2153,3958],[1906,3858],[1776,3736],[1737,3677],[1653,3473]]],["","primary",[[2636,4949],[2593,4894],[2552,4864],[2364,4832],[2251,4715]]],["","primary",[[3242,5523],[3202,5524],[3084,5433],[2950,5280],[2756,5119],[2663,4989]]],["","primary",[[3273,5498],[3248,5519]]],["","primary",[[3934,6239],[3929,6122],[3898,5964],[3832,5798],[3794,5743],[3630,5576],[3430,5476],[3337,5465],[3273,5498]]],["","residential",[[1587,460],[1584,558]]],["","tertiary",[[1776,5432],[1660,5510],[1551,5556]]],["","tertiary",[[1789,5424],[1776,5432]]],["Am. Kutinové","residential",[[2037,-553],[2057,-634],[2094,-695]]],["Mýto","primary",[[982,1500],[1049,1411]]],["Mýto","primary",[[976,1507],[982,1500]]],["Mýto","residential",[[955,1494],[890,1547]]],["Zahrádky","residential",[[846,1408],[842,1418]]],["Zahrádky","residential",[[806,1525],[756,1588],[641,1676]]],["","primary",[[2658,4981],[2636,4949]]],["","primary",[[2663,4989],[2658,4981]]],["","primary",[[1651,3464],[1616,3197],[1586,3091]]],["","primary",[[1653,3473],[1651,3464]]],["Vlárská","primary",[[1361,2627],[1128,2423],[1081,2367]]],["Vlárská","primary",[[1372,2637],[1361,2627]]],["","primary",[[1638,-2585],[1636,-2594]]],["Fr. Louckého","residential",[[1697,-17],[1713,-21]]],["Fr. Louckého","residential",[[1713,-21],[1719,-24]]],["Hodňov","residential",[[1738,-60],[1734,-61]]],["Hodňov","residential",[[1763,-61],[1761,-65]]],["Hodňov","residential",[[1765,-60],[1763,-61]]],["Fr. Louckého","residential",[[1732,-53],[1734,-61]]],["","primary",[[1636,-2594],[1598,-2785],[1569,-2838]]],["1. května","primary",[[1697,-17],[1677,-74]]],["1. května","primary",[[1698,-3],[1697,-17]]],["","residential",[[1895,-671],[1874,-673]]],["","residential",[[1905,-664],[1895,-671]]],["Hodňov","residential",[[1765,-60],[1738,-60]]],["","residential",[[1681,-306],[1648,-270]]],["","tertiary",[[6119,4095],[6126,4090]]],["Kloboucká","primary",[[1657,-259],[1650,-270],[1640,-263],[1647,-252],[1657,-259]]],["","tertiary",[[4219,6332],[4575,6122],[4639,6108]]],["","residential",[[1533,1070],[1536,1046]]],["","residential",[[1486,1047],[1513,1056]]],["Hliníky","residential",[[1552,1593],[1770,1617],[1934,1691],[2052,1716],[2146,1764],[2164,1731]]],["Pilařská","residential",[[718,2151],[928,2063]]],["Pilařská","residential",[[468,2059],[536,1867]]],["Zahrádky","residential",[[842,1418],[806,1525]]],["Am. Kutinové","residential",[[2028,-531],[2030,-536]]],["Kloboucká","primary",[[1749,-506],[1750,-511]]],["Am. Kutinové","residential",[[2035,-549],[2037,-553]]],["","primary",[[3248,5519],[3242,5523]]],["","residential",[[2163,613],[2260,671]]],["","residential",[[1368,901],[1396,924],[1358,1000]]],["","residential",[[1868,-698],[1885,-687]]],["Slunečná","residential",[[1763,1207],[1764,1138],[1796,1091],[1763,1076]]],["","residential",[[2252,-503],[2321,-518],[2452,-486],[2509,-521]]],["U Vodárny","residential",[[2406,-418],[2395,-476]]],["U Vodárny","residential",[[2395,-476],[2399,-488]]],["","tertiary",[[3063,-1005],[3233,-1186]]],["","tertiary",[[3057,-998],[3063,-1005]]],["Mlýnská","residential",[[2094,-695],[2103,-696]]],["H. Synkové","residential",[[1628,-126],[1630,-142]]],["Zahrady","residential",[[914,1276],[920,1288]]],["Zahrady","residential",[[915,1250],[913,1260]]],["Zahrady","residential",[[913,1260],[914,1276]]],["","residential",[[1767,5494],[1785,5477],[1789,5424]]],["Podzámčí","residential",[[1583,-317],[1560,-360],[1572,-395]]],["Podzámčí","residential",[[1640,-265],[1629,-268]]],["H. Synkové","residential",[[1621,-72],[1615,-72]]],["","tertiary",[[6011,4304],[6012,4281]]],["","tertiary",[[5963,4639],[5972,4466],[6011,4304]]],["Drahy","residential",[[1826,-220],[1783,-226]]],["","residential",[[2384,-723],[2326,-709]]],["Drahy","residential",[[1916,-225],[1908,-225]]],["Drahy","residential",[[1886,-223],[1859,-221]]],["Hodňov","residential",[[1828,-70],[1814,-57]]],["Drahy","residential",[[1783,-226],[1775,-232]]],["Fr. Louckého","residential",[[1734,-61],[1734,-63]]],["","residential",[[2207,4782],[2256,4814]]],["","tertiary",[[2235,4726],[2229,4735]]]];
    const OSM_STATIONS = [
      { id: 7249411665, place: "Am. Kutinové", part: "Brumov", lat: 49.0948968, lon: 18.0275125, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony", "Elektro"] },
      { id: 11824694889, place: "Družba × 1. května", part: "Brumov", lat: 49.0840673, lon: 18.0220728, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony", "Bioodpad"] },
      { id: 7249409164, place: "Družba", part: "Brumov", lat: 49.0853932, lon: 18.0216864, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony", "Bioodpad"] },
      { id: 7013758543, place: "U Vodárny", part: "Brumov", lat: 49.0944102, lon: 18.0330598, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 11824694888, place: "Družba × 1. května", part: "Brumov", lat: 49.0833238, lon: 18.0211408, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 7221958086, place: "Družba × 1. května", part: "Brumov", lat: 49.0856695, lon: 18.0227838, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 7249415229, place: "Družba × Školní", part: "Brumov", lat: 49.0866979, lon: 18.0214875, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 11824694897, place: "Družba × Školní", part: "Brumov", lat: 49.087268, lon: 18.0222519, materials: ["Plast", "Papír", "Bioodpad"] },
      { id: 7013771552, place: "Fr. Louckého", part: "Brumov", lat: 49.0910249, lon: 18.0238146, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 7249415556, place: "Hodňov", part: "Brumov", lat: 49.0906326, lon: 18.0252803, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 11824694887, place: "Hrbáč", part: "Brumov", lat: 49.0830076, lon: 18.0252298, materials: ["Plast", "Papír", "Nápojové kartony"] },
      { id: 7007907597, place: "J. Středovského", part: "Brumov", lat: 49.0867592, lon: 18.0253219, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 11824694891, place: "Mlýnská", part: "Brumov", lat: 49.0964352, lon: 18.0288434, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 7263287054, place: "Na Vyhlídce", part: "Brumov", lat: 49.0967753, lon: 18.0241246, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 7249406328, place: "Pivovarská", part: "Brumov", lat: 49.090684, lon: 18.0211205, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony", "Elektro"] },
      { id: 7241820806, place: "Podzámčí", part: "Brumov", lat: 49.093542, lon: 18.022342, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 7007934478, place: "Rozkvět × Am. Kutinové", part: "Brumov", lat: 49.0938781, lon: 18.0284506, materials: ["Plast", "Papír", "Nápojové kartony", "Bioodpad", "Textil"] },
      { id: 11824694894, place: "Rozkvět × Jos. Polácha", part: "Brumov", lat: 49.094001, lon: 18.0295254, materials: ["Plast", "Papír", "Bioodpad"] },
      { id: 7013730181, place: "Rozkvět × Jos. Polácha", part: "Brumov", lat: 49.09409, lon: 18.0296612, materials: ["Plast", "Papír", "Sklo", "Bioodpad"] },
      { id: 11824694890, place: "Uhlové", part: "Brumov", lat: 49.0976247, lon: 18.0244214, materials: ["Plast", "Papír"] },
      { id: 7007898333, place: "Školní", part: "Brumov", lat: 49.0889311, lon: 18.0230047, materials: ["Plast", "Papír", "Sklo"] },
      { id: 10879430980, place: "Zápotočí", part: "Brumov-Bylnice", lat: 49.1013909, lon: 18.0445529, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony", "Bioodpad"] },
      { id: 11824694876, place: "Široká × Mýto", part: "Bylnice", lat: 49.07717, lon: 18.0144674, materials: ["Plast", "Papír", "Sklo"] },
      { id: 7249389379, place: "Družba", part: "Bylnice", lat: 49.0823783, lon: 18.0199605, materials: ["Plast", "Papír", "Sklo"] },
      { id: 11824694877, place: "Hrbáč", part: "Bylnice", lat: 49.0808647, lon: 18.02342, materials: ["Plast", "Papír"] },
      { id: 11824684467, place: "Lůčky", part: "Bylnice", lat: 49.0720308, lon: 18.0126013, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 14520027648, place: "Pilařská", part: "Bylnice", lat: 49.0759934, lon: 18.0102205, materials: [] },
      { id: 11824694878, place: "Slunečná", part: "Bylnice", lat: 49.0786379, lon: 18.0219515, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony", "Bioodpad"] },
      { id: 7249409001, place: "Vlárská", part: "Bylnice", lat: 49.0652614, lon: 18.0200719, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony", "Bioodpad"] },
      { id: 7249394073, place: "Široká", part: "Bylnice", lat: 49.0788689, lon: 18.0177281, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 11627119921, place: "Sidonie – jižní část", part: "Sidonie", lat: 49.0532813, lon: 18.0842811, materials: ["Plast", "Papír", "Sklo", "Nápojové kartony"] },
      { id: 11627191078, place: "Sidonie – severní část", part: "Sidonie", lat: 49.0548186, lon: 18.0879209, materials: ["Plast", "Sklo"] },
      { id: 9093770418, place: "Svatý Štěpán – jižní část", part: "Svatý Štěpán", lat: 49.0428935, lon: 18.0273896, materials: ["Plast", "Papír", "Sklo"] },
      { id: 14520027662, place: "Svatý Štěpán – severní část", part: "Svatý Štěpán", lat: 49.0468467, lon: 18.0301318, materials: [] },
      { id: -1, place: "Družba 1217 (sběrné místo)", part: "Brumov", lat: 49.08669, lon: 18.0206, materials: ["Elektro"] },
      { id: -2, place: "Mýto 178", part: "Brumov", lat: 49.07636, lon: 18.01449, materials: ["Elektro"] },
      { id: -3, place: "Bylnice 128 (u smíšeného zboží)", part: "Svatý Štěpán", lat: 49.05859, lon: 18.0274, materials: ["Elektro"] },
      { id: -4, place: "Sidonie 135", part: "Sidonie", lat: 49.04559, lon: 18.0785, materials: ["Elektro"] },
      { id: -5, place: "Sidonie 9", part: "Sidonie", lat: 49.03225, lon: 18.05426, materials: ["Elektro"] },

    ];

    const input = document.getElementById('address-input');
    const clearButton = document.getElementById('clear-address');
    const suggestions = document.getElementById('suggestions');
    const addressStatus = document.getElementById('address-status');
    const results = document.getElementById('results');

    let selectedStreet = null;
    let selectedCp = null;
    let currentMatches = [];
    let activeIndex = -1;

    function normalizeText(value) {
      return String(value)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim();
    }

    function compactText(value) {
      return normalizeText(value).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
    }

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
      })[character]);
    }

    function parseAddress(value) {
      const text = String(value).trim().replace(/\s+/g, ' ');
      if (!text) return { streetQuery: '', cp: null };

      // Družba 1198, Družba č.p. 1198, Družba 1198/2 i Družba1198.
      let match = text.match(/^(.+?)(?:\s+|,?\s*č\.?\s*p\.?\s*)(\d{1,4})(?:\s*\/\s*\d{1,3})?$/i);
      if (!match) match = text.match(/^(.+?[^\d\s])(\d{3,4})$/);

      if (match && match[1].trim()) {
        return { streetQuery: match[1].trim().replace(/,$/, ''), cp: Number(match[2]) };
      }
      return { streetQuery: text, cp: null };
    }

    function exactStreet(query) {
      const compactQuery = compactText(query);
      return STREETS.find(item =>
        [item.name, ...item.aliases].some(name => compactText(name) === compactQuery)
      ) || null;
    }

    function findMatches(query) {
      const compactQuery = compactText(query);
      return STREETS
        .map(item => {
          const names = [item.name, ...item.aliases].map(compactText);
          let rank = 99;
          if (!compactQuery) rank = 50;
          else if (names.some(name => name === compactQuery)) rank = 0;
          else if (names.some(name => name.startsWith(compactQuery))) rank = 1;
          else if (names.some(name => name.split(' ').some(word => word.startsWith(compactQuery)))) rank = 2;
          else if (names.some(name => name.includes(compactQuery))) rank = 3;
          return { item, rank };
        })
        .filter(match => match.rank < 99)
        .sort((a, b) => a.rank - b.rank || a.item.name.localeCompare(b.item.name, 'cs'))
        .map(match => match.item);
    }

    function highlightedName(name, query) {
      const normalizedName = normalizeText(name);
      const normalizedQuery = normalizeText(query);
      if (!normalizedQuery) return escapeHtml(name);
      const index = normalizedName.indexOf(normalizedQuery);
      if (index < 0) return escapeHtml(name);
      return escapeHtml(name.slice(0, index)) +
        '<strong>' + escapeHtml(name.slice(index, index + normalizedQuery.length)) + '</strong>' +
        escapeHtml(name.slice(index + normalizedQuery.length));
    }

    function renderSuggestions() {
      const parsed = parseAddress(input.value);
      currentMatches = findMatches(parsed.streetQuery);
      activeIndex = currentMatches.length ? 0 : -1;

      if (!currentMatches.length) {
        suggestions.innerHTML = '<li class="no-results">Takovou ulici ani lokalitu jsem v seznamu nenašel.</li>';
      } else {
        suggestions.innerHTML = currentMatches.map((item, index) => {
          const alias = item.aliases.length ? '<span class="alias">také: ' + escapeHtml(item.aliases.join(', ')) + '</span>' : '';
          const suffix = parsed.cp ? ' ' + parsed.cp : '';
          return '<li id="suggestion-' + index + '" class="suggestion' + (index === activeIndex ? ' active' : '') +
            '" role="option" aria-selected="' + (index === activeIndex) + '" data-index="' + index + '">' +
            '<span>' + highlightedName(item.name, parsed.streetQuery) + escapeHtml(suffix) + alias + '</span>' +
            '<span class="part">' + escapeHtml(item.part) + '</span></li>';
        }).join('');
      }

      suggestions.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      updateActiveDescendant();
    }

    function closeSuggestions() {
      suggestions.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.setAttribute('aria-activedescendant', '');
      activeIndex = -1;
    }

    function updateActiveDescendant() {
      [...suggestions.querySelectorAll('.suggestion')].forEach((element, index) => {
        const active = index === activeIndex;
        element.classList.toggle('active', active);
        element.setAttribute('aria-selected', String(active));
        if (active) element.scrollIntoView({ block: 'nearest' });
      });
      input.setAttribute('aria-activedescendant', activeIndex >= 0 ? 'suggestion-' + activeIndex : '');
    }

    function numberMatches(cp, numbers) {
      return numbers.some(number =>
        Array.isArray(number) ? cp >= number[0] && cp <= number[1] : cp === number
      );
    }

    function resolveAddress(item, cp) {
      if (!item) return { state: 'none' };
      if (item.rule && item.rule.requiresCp && !cp) return { state: 'needs-cp' };

      if (item.rule && cp) {
        const matched = item.rule.special.find(rule => numberMatches(cp, rule.numbers));
        if (matched) return { state: 'ready', schedule: matched.schedule, houseType: 'bytový dům podle harmonogramu' };
      }

      if (item.schedule === 'unassigned') return { state: 'unassigned' };
      return {
        state: 'ready',
        schedule: item.schedule,
        houseType: item.rule && cp ? 'ostatní domy v ulici' : ''
      };
    }

    function addressLabel() {
      if (!selectedStreet) return '';
      return selectedStreet.name + (selectedCp ? ' ' + selectedCp : '');
    }

    function scheduleLabel(schedule) {
      return {
        odd: 'pátek v lichém týdnu, 1× za 14 dnů',
        even: 'pátek v sudém týdnu, 1× za 14 dnů',
        weekly: 'každý pátek, 1× týdně'
      }[schedule] || '';
    }

    function saveAddress() {
      try {
        if (!selectedStreet) {
          localStorage.removeItem(STORAGE_KEY);
          return;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ street: selectedStreet.name, cp: selectedCp }));
      } catch (error) {
        // Aplikace funguje i bez dostupného localStorage.
      }
    }


    let lastTrackedSearch = '';
    function trackAddressSearch(schedule) {
      const key = (selectedStreet ? selectedStreet.name : '') + '|' + (selectedCp || '') + '|' + schedule;
      if (key === lastTrackedSearch) return;
      lastTrackedSearch = key;
      let attempts = 0;
      const send = () => {
        if (window.goatcounter && window.goatcounter.count) {
          window.goatcounter.count({ path: 'vyhledani-adresy-' + schedule, event: true });
        } else if (++attempts < 20) {
          setTimeout(send, 500);
        }
      };
      send();
    }

    function applyAddress(item, cp, rewriteInput = false) {
      selectedStreet = item;
      selectedCp = cp || null;
      clearButton.hidden = !input.value && !item;

      if (rewriteInput && item) {
        input.value = item.name + (selectedCp ? ' ' + selectedCp : item.rule && item.rule.requiresCp ? ' ' : '');
        clearButton.hidden = false;
      }

      saveAddress();
      renderAddressState();
    }

    function renderAddressState() {
      const resolved = resolveAddress(selectedStreet, selectedCp);
      addressStatus.className = 'address-status';

      if (!selectedStreet) {
        addressStatus.textContent = '';
        results.hidden = true;
        results.innerHTML = '';
        return;
      }

      if (resolved.state === 'needs-cp') {
        addressStatus.classList.add('needs-number');
        addressStatus.innerHTML = 'Doplňte číslo popisné. <span class="detail">Například ' +
          escapeHtml(selectedStreet.name) + ' ' + (selectedStreet.name === 'Družba' ? '1198' : '123') +
          ' — typ domu pak poznám automaticky.</span>';
        results.hidden = true;
        results.innerHTML = '';
        return;
      }

      if (resolved.state === 'unassigned') {
        addressStatus.innerHTML = escapeHtml(addressLabel()) +
          ' <span class="detail">· tato adresa není v harmonogramu zařazená</span>';
        renderUnassigned();
        return;
      }

      const detail = [resolved.houseType, scheduleLabel(resolved.schedule)].filter(Boolean).join(' · ');
      addressStatus.innerHTML = escapeHtml(addressLabel()) +
        ' <span class="detail">· ' + escapeHtml(detail) + '</span>';
      renderResults(resolved.schedule);
      trackAddressSearch(resolved.schedule);
    }

    function chooseSuggestion(item) {
      const parsed = parseAddress(input.value);
      applyAddress(item, parsed.cp, true);
      closeSuggestions();
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }

    function handleInput() {
      const parsed = parseAddress(input.value);
      clearButton.hidden = !input.value;
      const exact = exactStreet(parsed.streetQuery);

      if (exact) {
        applyAddress(exact, parsed.cp, false);
        closeSuggestions();
      } else {
        selectedStreet = null;
        selectedCp = null;
        addressStatus.textContent = '';
        results.hidden = true;
        results.innerHTML = '';
        renderSuggestions();
      }
    }

    function clearAddress() {
      selectedStreet = null;
      selectedCp = null;
      input.value = '';
      clearButton.hidden = true;
      addressStatus.textContent = '';
      results.hidden = true;
      results.innerHTML = '';
      saveAddress();
      renderSuggestions();
      input.focus();
    }

    function utcDate(year, month, day) { return new Date(Date.UTC(year, month - 1, day)); }

    function addDays(date, days) {
      const copy = new Date(date.getTime());
      copy.setUTCDate(copy.getUTCDate() + days);
      return copy;
    }

    function dateKey(date) { return date.toISOString().slice(0, 10); }

    function isoWeek(date) {
      const target = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
      const day = target.getUTCDay() || 7;
      target.setUTCDate(target.getUTCDate() + 4 - day);
      const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
      return Math.ceil((((target - yearStart) / 86400000) + 1) / 7);
    }

    function todayUtc() {
      const now = new Date();
      return utcDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
    }

    function formatDate(date) {
      return new Intl.DateTimeFormat('cs-CZ', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
      }).format(date);
    }

    function formatWeekday(date) {
      return new Intl.DateTimeFormat('cs-CZ', { weekday: 'long', timeZone: 'UTC' }).format(date);
    }

    function formatDayMonthYear(date) {
      return new Intl.DateTimeFormat('cs-CZ', {
        day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
      }).format(date);
    }

    function formatShortDate(date) {
      return new Intl.DateTimeFormat('cs-CZ', {
        weekday: 'short', day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC'
      }).format(date);
    }

    function relativeLabel(date) {
      const difference = Math.round((date - todayUtc()) / 86400000);
      if (difference === 0) return 'dnes';
      if (difference === 1) return 'zítra';
      if (difference > 1) return 'za ' + difference + ' dní';
      return '';
    }

    function calendarUrl(title, date, details) {
      const start = dateKey(date).replaceAll('-', '');
      const end = dateKey(addDays(date, 1)).replaceAll('-', '');
      const params = new URLSearchParams({
        action: 'TEMPLATE', text: title, dates: start + '/' + end, details, location: 'Brumov-Bylnice'
      });
      return 'https://calendar.google.com/calendar/render?' + params.toString();
    }

    function termNotes(date, extraNotes = []) {
      const notes = [...extraNotes];
      const holiday = HOLIDAYS_2027.get(dateKey(date));
      if (holiday && dateKey(date) !== '2027-01-01') {
        notes.push({ text: 'Státní svátek: ' + holiday + ' – ověřte případný posun svozu', warning: true });
      }
      return notes;
    }

    function mixedTerms(schedule) {
      const terms = [];
      let friday = utcDate(2027, 1, 1);

      while (friday.getUTCFullYear() === 2027) {
        const key = dateKey(friday);
        const parity = isoWeek(friday) % 2 === 0 ? 'even' : 'odd';
        const isCityWide = key === '2027-01-08';

        if (schedule === 'weekly' || schedule === parity || isCityWide) {
          const actualDate = key === '2027-01-01' ? utcDate(2027, 1, 2) : friday;
          const notes = [];
          if (key === '2027-01-01') notes.push({ text: 'Přesunuto z pátku 1. ledna 2027', warning: false });
          if (isCityWide) notes.push({ text: 'Celoplošný svoz v celém Brumově-Bylnici', warning: false });
          terms.push({ date: actualDate, notes: termNotes(friday, notes) });
        }
        friday = addDays(friday, 7);
      }

      return terms.filter(term => term.date >= todayUtc());
    }

    function nextWeekly(day, shiftNewYear = false, skipNewYear = false) {
      // Svoz přesunutý z 1. 1. na sobotu 2. 1. musí zůstat nejbližším
      // termínem i během samotného 2. 1., ne až následující pátek.
      if (shiftNewYear && todayUtc() <= utcDate(2027, 1, 2)) {
        return {
          date: utcDate(2027, 1, 2),
          notes: [{ text: 'Přesunuto z pátku 1. ledna 2027', warning: false }]
        };
      }
      const start = todayUtc() > utcDate(2027, 1, 1) ? todayUtc() : utcDate(2027, 1, 1);
      let date = start;
      while (date.getUTCFullYear() === 2027 &&
        (date.getUTCDay() !== day || (skipNewYear && dateKey(date) === '2027-01-01'))) {
        date = addDays(date, 1);
      }
      if (date.getUTCFullYear() !== 2027) return null;

      const notes = [];
      if (shiftNewYear && dateKey(date) === '2027-01-01') {
        date = utcDate(2027, 1, 2);
        notes.push({ text: 'Přesunuto z pátku 1. ledna 2027', warning: false });
      }
      return { date, notes: termNotes(date, notes) };
    }

    function nextMonthlyGlass(day) {
      const start = todayUtc() > utcDate(2027, 1, 1) ? todayUtc() : utcDate(2027, 1, 1);
      for (let month = 1; month <= 12; month++) {
        let date = utcDate(2027, month, 1);
        while (date.getUTCMonth() === month - 1) {
          if (date.getUTCDay() === day && isoWeek(date) % 2 === 0) {
            if (date >= start) return { date, notes: termNotes(date) };
            break;
          }
          date = addDays(date, 1);
        }
      }
      return null;
    }

    function notesHtml(notes) {
      if (!notes.length) return '';
      return '<div class="notes">' + notes.map(note =>
        '<p class="note' + (note.warning ? ' warning' : '') + '">' + escapeHtml(note.text) + '</p>'
      ).join('') + '</div>';
    }

    function termNoteHtml(notes) {
      if (!notes.length) return '';
      const warning = notes.some(note => note.warning);
      return '<span class="term-note-icon' + (warning ? '' : ' info') + '" aria-hidden="true">' +
        (warning ? '!' : 'i') + '</span>';
    }

    function closeFloatingTooltip() {
      document.querySelectorAll('.floating-tooltip').forEach(item => item.remove());
      document.querySelectorAll('.term-row.has-note').forEach(item => item.setAttribute('aria-expanded', 'false'));
    }

    function stationPanel(category) {
      const stations = OSM_STATIONS.filter(station =>
        category.materials.some(material => station.materials.includes(material)));
      return '<div class="station-panel" hidden>' +
        '<p class="station-panel-title">Kde najdu kontejner (' + stations.length + ' stanovišť)</p>' +
        '<p class="station-panel-note">' + escapeHtml(category.note) + ' Mapu lze posouvat a přibližovat; kliknutí na špendlík otevře místo v Google mapách.</p>' +
        '<div class="virtual-map" data-station-ids="' + stations.map(station => station.id).join(',') + '" aria-label="Mapa stanovišť"></div>' +
        '</div>';
    }

    function initVirtualMap(mapElement) {
      if (mapElement.dataset.ready) return;
      mapElement.dataset.ready = '1';
      const ids = mapElement.dataset.stationIds.split(',').map(Number);
      const stations = ids.map(id => OSM_STATIONS.find(station => station.id === id)).filter(Boolean);
      const project = station => ({
        x: (station.lon - 18.0) * 73000,
        y: (49.09 - station.lat) * 110540
      });
      const points = stations.map(project);
      const minX = Math.min(...points.map(point => point.x));
      const maxX = Math.max(...points.map(point => point.x));
      const minY = Math.min(...points.map(point => point.y));
      const maxY = Math.max(...points.map(point => point.y));
      let centerX = (minX + maxX) / 2;
      let centerY = (minY + maxY) / 2;
      const aspect = (mapElement.clientWidth || 700) / (mapElement.clientHeight || 430);
      let viewWidth = Math.max((maxX - minX) * 1.18, (maxY - minY) * 1.18 * aspect, 1200);

      const roadPaths = OSM_ROADS.map(road => {
        const d = road[2].map((point, index) => (index ? 'L' : 'M') + point[0] + ' ' + point[1]).join('');
        const major = ['primary', 'secondary', 'tertiary'].includes(road[1]);
        return { name: road[0], major, d, points: road[2] };
      });

      // One label per street name, placed on its longest segment.
      const labelByName = new Map();
      roadPaths.forEach(road => {
        if (!road.name) return;
        for (let i = 1; i < road.points.length; i++) {
          const a = road.points[i - 1];
          const b = road.points[i];
          const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
          const current = labelByName.get(road.name);
          if (!current || length > current.length) {
            let angle = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
            if (angle > 90) angle -= 180;
            if (angle < -90) angle += 180;
            labelByName.set(road.name, {
              name: road.name,
              x: (a[0] + b[0]) / 2,
              y: (a[1] + b[1]) / 2,
              angle,
              length
            });
          }
        }
      });

      mapElement.innerHTML =
        '<svg role="img" aria-label="Schematická mapa stanovišť s názvy ulic"></svg>' +
        '<div class="map-controls"><button type="button" data-zoom="1" aria-label="Přiblížit mapu">+</button>' +
        '<button type="button" data-zoom="-1" aria-label="Oddálit mapu">−</button></div>' +
        '<div class="map-attribution">Silnice a body © OpenStreetMap</div>';
      const svg = mapElement.querySelector('svg');

      function render() {
        const width = mapElement.clientWidth || 700;
        const height = mapElement.clientHeight || 430;
        const viewHeight = viewWidth * height / width;
        const scale = viewWidth / width; // metres per screen pixel
        svg.setAttribute('viewBox',
          (centerX - viewWidth / 2) + ' ' + (centerY - viewHeight / 2) + ' ' + viewWidth + ' ' + viewHeight);

        const casingWidth = 7 * scale;
        const roadWidth = 4.6 * scale;
        const majorWidth = 6 * scale;
        let html = '<rect x="' + (centerX - viewWidth / 2) + '" y="' + (centerY - viewHeight / 2) +
          '" width="' + viewWidth + '" height="' + viewHeight + '" fill="#eef1ea"></rect>';
        html += roadPaths.map(road =>
          '<path class="map-road-casing" d="' + road.d + '" stroke-width="' + casingWidth + '"></path>').join('');
        html += roadPaths.map(road =>
          '<path class="map-road' + (road.major ? ' map-road-major' : '') + '" d="' + road.d +
          '" stroke-width="' + (road.major ? majorWidth : roadWidth) + '"></path>').join('');

        if (viewWidth < 5600) {
          const fontSize = 11 * scale;
          html += Array.from(labelByName.values()).map(label =>
            '<text class="map-label" x="' + label.x + '" y="' + label.y + '" font-size="' + fontSize +
            '" stroke-width="' + (3 * scale) + '" text-anchor="middle" transform="rotate(' +
            label.angle.toFixed(1) + ' ' + label.x + ' ' + label.y + ')">' +
            escapeHtml(label.name) + '</text>').join('');
        }

        const pinRadius = 14 * scale;
        html += stations.map((station, index) => {
          const point = points[index];
          const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + station.lat + ',' + station.lon;
          return '<a class="svg-pin" href="' + mapUrl + '" target="_blank" rel="noopener">' +
            '<title>' + escapeHtml(station.place + ', ' + station.part) + '</title>' +
            '<circle cx="' + point.x + '" cy="' + point.y + '" r="' + pinRadius +
            '" stroke-width="' + (2 * scale) + '"></circle>' +
            '<text x="' + point.x + '" y="' + point.y + '" font-size="' + (11 * scale) + '">' +
            (index + 1) + '</text></a>';
        }).join('');
        svg.innerHTML = html;
      }

      let dragging = null;
      let moved = false;
      mapElement.addEventListener('pointerdown', event => {
        if (event.target.closest('.map-controls') || event.target.closest('.svg-pin')) return;
        dragging = { x: event.clientX, y: event.clientY, centerX, centerY };
        moved = false;
        mapElement.setPointerCapture(event.pointerId);
      });
      mapElement.addEventListener('pointermove', event => {
        if (!dragging) return;
        const dx = event.clientX - dragging.x;
        const dy = event.clientY - dragging.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
        const scale = viewWidth / (mapElement.clientWidth || 700);
        centerX = dragging.centerX - dx * scale;
        centerY = dragging.centerY - dy * scale;
        render();
      });
      mapElement.addEventListener('pointerup', () => { dragging = null; });
      mapElement.addEventListener('pointercancel', () => { dragging = null; });
      mapElement.addEventListener('click', event => {
        const zoomButton = event.target.closest('[data-zoom]');
        if (zoomButton) {
          viewWidth = Math.max(650, Math.min(9500,
            viewWidth * (Number(zoomButton.dataset.zoom) > 0 ? 0.62 : 1.6)));
          render();
          return;
        }
        if (moved && event.target.closest('.svg-pin')) event.preventDefault();
        moved = false;
      });
      render();
    }

    const SORTING_GUIDE = {
      'Plast, nápojové kartony a plechovky': {
        yes: [
          'sešlápnuté PET lahve',
          'plastové obaly, fólie, sáčky a tašky',
          'kelímky a krabičky od potravin',
          'obaly od kosmetiky, pracích a čisticích prostředků',
          'nápojové kartony od mléka, džusů a krabicového vína',
          'hliníkové nápojové plechovky'
        ],
        no: [
          'mastné obaly a obaly se zbytky potravin nebo čisticích prostředků',
          'obaly od žíravin, barev a jiných nebezpečných látek',
          'měkké sáčky od kávy a práškových potravin',
          'nápojové kartony se zbytky potravin a nápojů',
          'novodurové trubky a podlahové krytiny',
          'konzervy od potravin a krmiva, kovová víčka a ostatní kovové odpady',
          'elektrospotřebiče a baterie'
        ]
      },
      'Papír a lepenka': {
        yes: [
          'noviny, časopisy a sešity',
          'krabice a cokoliv z lepenky',
          'papírové obaly',
          'bublinkové obálky bez plastového vnitřku',
          'papír s kancelářskými sponkami'
        ],
        no: [
          'mastný, mokrý nebo jinak znečištěný papír',
          'termopapír, například některé účtenky',
          'použité papírové kapesníky a dětské pleny',
          'uhlový papír',
          'celé svazky knih'
        ]
      },
      'Barevné sklo': {
        yes: [
          'barevné lahve od nápojů',
          'barevné sklenice od zavařenin a kečupů',
          'rozbité barevné obalové sklo',
          'tabulové sklo z oken a dveří'
        ],
        no: [
          'bílé sklo',
          'keramika a porcelán',
          'autosklo a drátované sklo',
          'zrcadla a pokovené sklo',
          'varné a laboratorní sklo, sklokeramika',
          'kovová víčka a uzávěry'
        ]
      },
      'Bílé sklo': {
        yes: [
          'čiré lahve od nápojů',
          'čiré sklenice od zavařenin a kečupů',
          'rozbité čiré obalové sklo',
          'čiré tabulové sklo z oken a dveří'
        ],
        no: [
          'barevné sklo',
          'keramika a porcelán',
          'autosklo a drátované sklo',
          'zrcadla a pokovené sklo',
          'varné a laboratorní sklo, sklokeramika',
          'kovová víčka a uzávěry'
        ]
      },
      'Bioodpad': {
        yes: [
          'zbytky a slupky z ovoce a zeleniny',
          'pečivo',
          'vaječné a ořešné skořápky',
          'kávová sedlina a čajové sáčky bez plastu',
          'posekaná tráva, listí, plevel a seno',
          'piliny a dřevní štěpka',
          'vyhaslý popel ze dřeva',
          'ruličky od toaletního papíru a plata od vajec'
        ],
        no: [
          'kosti, maso a kůže',
          'mrtvá těla zvířat a jejich trus',
          'omáčky, pomazánky a těstoviny',
          'jedlé oleje a tuky',
          'plastové sáčky a obaly',
          'kamení a zemina'
        ]
      },
      'Elektroodpad a baterie': {
        yes: [
          'drobné elektrozařízení do rozměru vhozu 51 × 36 × 40 cm',
          'mobilní telefony, kalkulačky, rádia a přehrávače',
          'drobné kuchyňské spotřebiče, fény a mixéry',
          'elektronické hračky a hobby nářadí',
          'baterie a akumulátory'
        ],
        no: [
          'televizory a monitory',
          'zářivky a úsporné žárovky',
          'lednice, pračky a jiné velké spotřebiče',
          'autobaterie',
          'spotřebiče větší než vhoz kontejneru'
        ]
      }
    };

    function sortingPanel(category) {
      const guide = SORTING_GUIDE[category.title];
      if (!guide) return '';
      const list = items => '<ul>' + items.map(item => '<li>' + escapeHtml(item) + '</li>').join('') + '</ul>';
      return '<div class="sorting-panel" hidden>' +
        '<div class="sorting-columns">' +
          '<div class="sorting-yes"><h4>✓ Co sem patří</h4>' + list(guide.yes) + '</div>' +
          '<div class="sorting-no"><h4>× Co sem nepatří</h4>' + list(guide.no) + '</div>' +
        '</div>' +
        (['Plast, nápojové kartony a plechovky', 'Papír a lepenka'].includes(category.title)
          ? '<p class="sorting-note">Obaly vyprázdněte a pokud možno sešlápněte. Rozhodující je označení konkrétního kontejneru.</p>'
          : '') +
      '</div>';
    }



    const PACKAGING_SYMBOL_GROUPS = [
      {
        title: 'Plasty', color: '#d5ae0d', pastel: '#fdf3c4',
        symbols: [
          { code: 'PET', number: '1', material: 'polyethylentereftalát', destination: 'Žlutý kontejner', detail: 'Plast, nápojové kartony a plechovky. Prázdný obal pokud možno sešlápněte.' },
          { code: 'HDPE', number: '2', material: 'tvrdý polyethylen', destination: 'Žlutý kontejner', detail: 'Plast, nápojové kartony a plechovky. Prázdný obal pokud možno sešlápněte.' },
          { code: 'PVC', number: '3', material: 'polyvinylchlorid', destination: 'Směsný odpad, ne žlutý kontejner', detail: 'Běžný obal z PVC dejte do směsného odpadu. Větší kusy a stavební PVC řešte na sběrném místě.', color: '#b81d24', pastel: '#fdf0f0' },
          { code: 'LDPE', number: '4', material: 'měkký polyethylen', destination: 'Žlutý kontejner', detail: 'Plast, nápojové kartony a plechovky. Platí pro čisté sáčky a fólie.' },
          { code: 'PP', number: '5', material: 'polypropylen', destination: 'Žlutý kontejner', detail: 'Plast, nápojové kartony a plechovky. Prázdný obal pokud možno sešlápněte.' },
          { code: 'PS', number: '6', material: 'polystyren', destination: 'Žlutý kontejner', detail: 'Obalový polystyren v menších kusech. Stavební polystyren do žlutého kontejneru nepatří.' },
          { code: 'Ostatní', number: '7', material: 'ostatní plasty', destination: 'Žlutý kontejner', detail: 'Platí pro prázdné plastové obaly. Rozhodující je označení konkrétního kontejneru.' }
        ]
      },
      {
        title: 'Papír', color: '#2a4c90', pastel: '#e3eaf6',
        symbols: [
          { code: 'PAP', number: '20', material: 'vlnitá lepenka', destination: 'Modrý kontejner', detail: 'Papír a lepenka. Krabice rozložte, aby nezabíraly místo.' },
          { code: 'PAP', number: '21', material: 'hladká lepenka', destination: 'Modrý kontejner', detail: 'Papír a lepenka. Mastný nebo mokrý papír sem nepatří.' },
          { code: 'PAP', number: '22', material: 'papír', destination: 'Modrý kontejner', detail: 'Papír a lepenka. Mastný nebo mokrý papír sem nepatří.' }
        ]
      },
      {
        title: 'Sklo', color: '#316f2f', pastel: '#e6f0e4',
        symbols: [
          { code: 'GL', number: '70', material: 'čiré sklo', destination: 'Bílý kontejner', detail: 'Bílé sklo. Platí pro obalové sklo, ne pro keramiku, zrcadla ani varné sklo.' },
          { code: 'GL', number: '71', material: 'zelené sklo', destination: 'Zelený kontejner', detail: 'Barevné sklo. Platí pro obalové sklo, ne pro keramiku, zrcadla ani varné sklo.' },
          { code: 'GL', number: '72', material: 'hnědé sklo', destination: 'Zelený kontejner', detail: 'Barevné sklo. Platí pro obalové sklo, ne pro keramiku, zrcadla ani varné sklo.' }
        ]
      },
      {
        title: 'Kovy', color: '#505050', pastel: '#eeeeee',
        symbols: [
          { code: 'FE', number: '40', material: 'ocel', destination: 'Sběrné místo, ne žlutý kontejner', detail: 'Ocelové konzervy od potravin a krmiva, kovová víčka a ostatní kovové odpady do žluté nádoby v Brumově-Bylnici nepatří. Odevzdejte je na sběrném místě nebo v kovošrotu. Výjimkou je plechovka od nápoje, ta patří do žluté nebo oranžové nádoby společně s plastem.' },
          { code: 'AL', number: '41', material: 'hliník, také ALU', destination: 'Žlutý kontejner', detail: 'Hliníkové plechovky od nápojů a čistý alobal patří v Brumově-Bylnici do žluté nebo oranžové nádoby společně s plastem a nápojovými kartony. Ostatní kovové odpady odevzdejte na sběrném místě.' }
        ]
      },
      {
        title: 'Nápojové kartony', color: '#d06915', pastel: '#fbe9d9',
        symbols: [
          { code: 'C/PAP', number: '', material: 'kombinovaný nápojový karton', destination: 'Žlutý kontejner', detail: 'V Brumově-Bylnici patří nápojové kartony společně s plastem a plechovkami. Karton vyprázdněte a sešlápněte. Měkké sáčky od kávy sem nepatří.' },
          { code: 'C/PAP', number: '81', material: 'papír a plast', destination: 'Žlutý kontejner', detail: 'Pokud jde o nápojový karton, v Brumově-Bylnici patří společně s plastem a plechovkami. Karton vyprázdněte a sešlápněte.' },
          { code: 'C/PAP', number: '84', material: 'papír, plast a hliník', destination: 'Žlutý kontejner', detail: 'Pokud jde o nápojový karton, v Brumově-Bylnici patří společně s plastem a plechovkami. Karton vyprázdněte a sešlápněte.' }
        ]
      }
    ];

    function packagingSymbolSvg(number) {
      const label = number
        ? '<text x="50" y="57" text-anchor="middle" font-size="' + (number.length > 1 ? '20' : '24') + '" font-weight="800" fill="currentColor">' + escapeHtml(number) + '</text>'
        : '';
      // Tvar značky podle Recycle empty.svg (Inc ru, Wikimedia Commons, CC BY-SA), upravená barva a text.
      return '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<path d="m32,32 13-22c0,0 5-5 10-1l12,21m5,9 12,23c0,0 2,7-4,9l-25,0m-10,0-26-1c0,0-7-2-5-8l11-21" ' +
        'fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"></path>' +
        '<path d="m46,70 15-9v18zM17,40l15-8v18zM57,30l15-8v17z" fill="currentColor"></path>' +
        label + '</svg>';
    }

    function packagingLegendHtml() {
      let symbolIndex = 0;
      const chips = PACKAGING_SYMBOL_GROUPS.flatMap(group => group.symbols.map(symbol => {
        const index = symbolIndex++;
        const color = symbol.color || group.color;
        const pastel = symbol.pastel || group.pastel;
        const label = symbol.code + (symbol.number ? ' ' + symbol.number : '');
        return '<button class="symbol-chip" type="button" aria-pressed="false" data-symbol-index="' + index + '" ' +
          'style="--symbol-color:' + color + ';--symbol-pastel:' + pastel + '" ' +
          'aria-label="Značka ' + escapeHtml(label) + ', ' + escapeHtml(symbol.material) + '">' +
          packagingSymbolSvg(symbol.number) +
          '<span class="symbol-code">' + escapeHtml(symbol.code) + '</span></button>';
      })).join('');
      return '<section class="symbol-legend" aria-label="Značka na obalu">' +
        '<button class="symbol-toggle" type="button" aria-expanded="false">' +
          '<span class="symbol-toggle-badge" aria-hidden="true">' + packagingSymbolSvg('') + '</span>' +
          '<span class="symbol-toggle-text"><strong>Značka na obalu</strong>' +
          '<span>Nevíte, kam obal patří? Najděte jeho značku.</span></span>' +
          '<span class="symbol-chevron" aria-hidden="true"></span>' +
        '</button>' +
        '<div class="symbol-panel" hidden>' +
          '<div class="symbol-chips">' + chips +
          '</div>' +
          '<p class="symbol-note">Víčko může mít jinou značku než tělo obalu. Silně znečištěný obal nebo obal se zbytky chemikálií do tříděného odpadu nepatří. Rozhodující je označení konkrétního kontejneru.</p>' +
        '</div>' +
      '</section>';
    }


    let symbolModalReturnFocus = null;

    function closeSymbolModal() {
      const modal = document.querySelector('.symbol-modal');
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove('symbol-modal-open');
      if (symbolModalReturnFocus) symbolModalReturnFocus.focus();
      symbolModalReturnFocus = null;
    }

    function openSymbolModal(entry, chip) {
      let modal = document.querySelector('.symbol-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.className = 'symbol-modal';
        modal.hidden = true;
        document.body.appendChild(modal);
      }
      const symbol = entry.symbol;
      const color = symbol.color || entry.group.color;
      const pastel = symbol.pastel || entry.group.pastel;
      const label = symbol.code + (symbol.number ? ' ' + symbol.number : '');
      const destinationColors = [
        ['Žlutý', '#f2b705', '#1c1c1e'],
        ['Modrý', '#1769c2', '#ffffff'],
        ['Zelený', '#16834b', '#ffffff'],
        ['Bílý', '#ffffff', '#1c1c1e'],
        ['Směsný', '#3a3a3c', '#ffffff'],
        ['Sběrné místo', '#b81d24', '#ffffff']
      ];
      const destinationColor = destinationColors.find(item => symbol.destination.startsWith(item[0])) || [null, pastel, '#1c1c1e'];
      modal.innerHTML =
        '<div class="symbol-modal-backdrop" data-symbol-close></div>' +
        '<div class="symbol-modal-card" role="dialog" aria-modal="true" aria-labelledby="symbol-modal-title" ' +
          'style="--symbol-color:' + color + ';--symbol-pastel:' + pastel + ';--destination-bg:' + destinationColor[1] + ';--destination-text:' + destinationColor[2] + '">' +
          '<button class="symbol-modal-close" type="button" data-symbol-close aria-label="Zavřít">×</button>' +
          '<div class="symbol-modal-icon">' + packagingSymbolSvg(symbol.number) +
            '<span>' + escapeHtml(symbol.code) + '</span></div>' +
          '<h3 id="symbol-modal-title">' + escapeHtml(label) + '</h3>' +
          '<p class="symbol-modal-material">' + escapeHtml(symbol.material) + '</p>' +
          '<p class="symbol-modal-destination">' + escapeHtml(symbol.destination) + '</p>' +
          '<p class="symbol-modal-detail">' + escapeHtml(symbol.detail) + '</p>' +
        '</div>';
      symbolModalReturnFocus = chip;
      modal.hidden = false;
      document.body.classList.add('symbol-modal-open');
      modal.querySelector('.symbol-modal-close').focus();
    }

    function sortedWasteHtml() {
      const categories = [
        { title: 'Plast, nápojové kartony a plechovky', description: 'Každou středu', color: '#f2b705', pastel: '#fff4cf', term: nextWeekly(3), materials: ['Plast', 'Nápojové kartony'], note: 'Stanoviště z OpenStreetMap, kde je uveden plast nebo nápojové kartony. Seznam nemusí být úplný.' },
        { title: 'Papír a lepenka', description: 'Každý čtvrtek', color: '#1769c2', pastel: '#e7f0fb', term: nextWeekly(4), materials: ['Papír'], note: 'Stanoviště z OpenStreetMap, kde je uveden papír. Seznam nemusí být úplný.' },
        { title: 'Barevné sklo', description: 'První středa v sudém týdnu měsíce', color: '#16834b', pastel: '#e5f3eb', term: nextMonthlyGlass(3), materials: ['Sklo'], note: 'OpenStreetMap nerozlišuje barevné a bílé sklo, proto jsou uvedená všechna stanoviště se sklem. Seznam nemusí být úplný.' },
        { title: 'Bílé sklo', description: 'První čtvrtek v sudém týdnu měsíce', color: '#c9cfcb', pastel: '#f7f7f4', term: nextMonthlyGlass(4), materials: ['Sklo'], note: 'OpenStreetMap nerozlišuje bílé a barevné sklo, proto jsou uvedená všechna stanoviště se sklem. Seznam nemusí být úplný.' },
        { title: 'Bioodpad', description: 'Každý pátek', color: '#7a4a21', pastel: '#f2e7dc', term: nextWeekly(5, false, true), materials: ['Bioodpad'], note: 'Stanoviště z OpenStreetMap, kde je uveden bioodpad. Seznam nemusí být úplný.' },
        { title: 'Elektroodpad a baterie', description: 'Červené kontejnery ASEKOL, kdykoli', color: '#c1272d', pastel: '#fbe9e9', term: null, noTermText: '7 stanovišť ve městě', materials: ['Elektro'], note: 'Stanoviště červených kontejnerů podle mapy ASEKOL (cervenekontejnery.cz), ověřeno 30. 12. 2026.' }
      ];

      return '<h2 id="trideny" class="section-title">Tříděný odpad</h2>' +
        '<p class="section-intro">Nejbližší termíny svozu z kontejnerových stanovišť.</p>' +
        packagingLegendHtml() +
        '<div class="sorted-list">' + categories.map(category => {
          const heading = '<div><h3><span class="bin-dot" style="background:' + category.color + '"></span>' +
            escapeHtml(category.title) + '</h3><p class="description">' + escapeHtml(category.description) + '</p></div>';
          if (!category.term) return '<article class="sorted-row" style="background:' + category.pastel + ';box-shadow:inset 5px 0 0 ' + category.color + '">' + heading +  '<div class="date">' + escapeHtml(category.noTermText || 'V roce 2027 už není další termín') + '</div>' +
            '<div class="sorted-actions"><button class="where-button guide-button" type="button" aria-expanded="false">Co sem patří</button>' +
            '<button class="where-button" type="button" aria-expanded="false">Kde najdu</button></div>' +
            stationPanel(category) + sortingPanel(category) + '</article>';

          const calendar = calendarUrl(
            'Svoz odpadu – ' + category.title,
            category.term.date,
            category.description + '\nBrumov-Bylnice\nTermín si prosím ověřte na webu města.'
          );
          return '<article class="sorted-row" style="background:' + category.pastel + ';box-shadow:inset 5px 0 0 ' + category.color + '">' + heading +
            '<div><div class="date">' + escapeHtml(formatShortDate(category.term.date)) + '</div>' +
            '<p class="relative">' + escapeHtml(relativeLabel(category.term.date)) + '</p></div>' +
            '<div class="sorted-actions">' +
              '<button class="where-button guide-button" type="button" aria-expanded="false">Co sem patří</button>' +
              '<button class="where-button" type="button" aria-expanded="false">Kde najdu</button>' +
              '<a class="sorted-calendar-icon" href="' + escapeHtml(calendar) + '" target="_blank" rel="noopener" ' +
              'aria-label="Přidat termín ' + escapeHtml(category.title) + ' do Google Kalendáře" ' +
              'title="Přidat tento termín do Google Kalendáře">' + calendarIconSvg() + '</a>' +
            '</div>' +
            notesHtml(category.term.notes) + stationPanel(category) + sortingPanel(category) + '</article>';
        }).join('') + '</div>' +
        '<p class="sorted-source">Stanoviště: data © přispěvatelé <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL), staženo 27. 12. 2026. Město uvádí 47 kontejnerových hnízd, v datech je 34 bodů.</p>';
    }

    function renderUnassigned() {
      results.innerHTML =
        '<article class="warning">' +
          '<h2>Termín pro tuto adresu nemám v harmonogramu</h2>' +
          '<p>Adresa <strong>' + escapeHtml(addressLabel()) + '</strong> existuje, ale v použitém harmonogramu pro rok 2027 není zařazená. Termín proto neodhaduji.</p>' +
          '<p>Ověřte si svoz na <a href="' + CITY_WASTE_URL + '" target="_blank" rel="noopener">webu města Brumov-Bylnice</a> ' +
          'nebo telefonicky na Městském úřadě Brumov-Bylnice, odpadové hospodářství: ' +
          '<a href="tel:' + CITY_PHONE.replaceAll(' ', '') + '">' + CITY_PHONE + '</a>.</p>' +
        '</article>' + sortedWasteHtml();
      results.hidden = false;
    }

    function calendarIconSvg() {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="3" y="5" width="18" height="16" rx="3"></rect>' +
        '<path d="M3 10h18M8 3v4M16 3v4M12 13v6M9 16h6"></path></svg>';
    }

    function fileSlug(text) {
      return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    function icsEscape(text) {
      return String(text).replace(/\\/g, '\\\\').replace(/;/g, '\\;')
        .replace(/,/g, '\\,').replace(/\n/g, '\\n');
    }

    function calendarIcs(schedule) {
      const terms = mixedTerms(schedule);
      const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
      const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Roman Holba//Svoz odpadu Brumov-Bylnice 2027//CS',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'X-WR-CALNAME:' + icsEscape('Svoz směsného odpadu – ' + addressLabel())
      ];
      terms.forEach(term => {
        const start = dateKey(term.date).replaceAll('-', '');
        const end = dateKey(addDays(term.date, 1)).replaceAll('-', '');
        const description = [
          'Směsný komunální odpad',
          addressLabel() + ', Brumov-Bylnice',
          scheduleLabel(schedule),
          ...term.notes.map(note => note.text),
          'Termín si prosím ověřte na webu města.'
        ].join('\n');
        lines.push(
          'BEGIN:VEVENT',
          'UID:svoz-' + start + '-' + fileSlug(addressLabel()) + '@romanholba.cz',
          'DTSTAMP:' + stamp,
          'DTSTART;VALUE=DATE:' + start,
          'DTEND;VALUE=DATE:' + end,
          'SUMMARY:' + icsEscape('Svoz směsného odpadu – ' + addressLabel()),
          'DESCRIPTION:' + icsEscape(description),
          'LOCATION:' + icsEscape(addressLabel() + ', Brumov-Bylnice'),
          'BEGIN:VALARM',
          'TRIGGER:-PT6H',
          'ACTION:DISPLAY',
          'DESCRIPTION:' + icsEscape('Zítra je svoz směsného odpadu – ' + addressLabel()),
          'END:VALARM',
          'END:VEVENT'
        );
      });
      lines.push('END:VCALENDAR');
      return lines.join('\r\n') + '\r\n';
    }

    function buildPdfFromJpeg(jpegBytes, imageWidth, imageHeight) {
      const encoder = new TextEncoder();
      const chunks = [];
      const offsets = [];
      let length = 0;
      const push = data => {
        const bytes = typeof data === 'string' ? encoder.encode(data) : data;
        chunks.push(bytes);
        length += bytes.length;
      };
      const object = (number, body) => {
        offsets[number] = length;
        push(number + ' 0 obj\n');
        if (typeof body === 'function') body(); else push(body);
        push('\nendobj\n');
      };

      push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
      object(1, '<< /Type /Catalog /Pages 2 0 R >>');
      object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
      object(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] ' +
        '/Resources << /XObject << /Im1 4 0 R >> >> /Contents 5 0 R >>');
      object(4, () => {
        push('<< /Type /XObject /Subtype /Image /Width ' + imageWidth + ' /Height ' + imageHeight +
          ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' +
          jpegBytes.length + ' >>\nstream\n');
        push(jpegBytes);
        push('\nendstream');
      });
      const content = 'q\n595.28 0 0 841.89 0 0 cm\n/Im1 Do\nQ\n';
      object(5, '<< /Length ' + content.length + ' >>\nstream\n' + content + 'endstream');

      const xrefOffset = length;
      push('xref\n0 6\n0000000000 65535 f \n');
      for (let i = 1; i <= 5; i++) {
        push(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
      }
      push('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xrefOffset + '\n%%EOF\n');

      const pdf = new Uint8Array(length);
      let position = 0;
      chunks.forEach(chunk => { pdf.set(chunk, position); position += chunk.length; });
      return pdf;
    }

    function printCalendarDataUrl(schedule) {
      const terms = mixedTerms(schedule);
      const canvas = document.createElement('canvas');
      canvas.width = 1240;
      canvas.height = 1754;
      const ctx = canvas.getContext('2d');
      const monthNames = ['Leden', 'Únor', 'Březen', 'Duben', 'Květen', 'Červen',
        'Červenec', 'Srpen', 'Září', 'Říjen', 'Listopad', 'Prosinec'];
      const dayNames = ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'];

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#b81d24';
      ctx.fillRect(0, 0, canvas.width, 18);
      ctx.fillStyle = '#211d1a';
      ctx.font = '800 54px Arial, sans-serif';
      ctx.fillText('Svoz směsného odpadu 2027', 90, 105);
      ctx.font = '700 34px Arial, sans-serif';
      ctx.fillText(addressLabel() + ', Brumov-Bylnice', 90, 158);
      ctx.fillStyle = '#6f675f';
      ctx.font = '400 27px Arial, sans-serif';
      ctx.fillText('Režim: ' + scheduleLabel(schedule), 90, 202);

      const notedTerms = terms.filter(term => term.notes.length);
      const gridTop = 255;
      const gridLeft = 90;
      const colWidth = 340;
      const rowHeight = 285;
      for (let month = 0; month < 12; month++) {
        const x = gridLeft + (month % 3) * (colWidth + 20);
        const y = gridTop + Math.floor(month / 3) * rowHeight;
        ctx.fillStyle = month % 2 ? '#fbf7f2' : '#fff5f5';
        if (ctx.roundRect) {
          ctx.beginPath();
          ctx.roundRect(x, y, colWidth, rowHeight - 22, 18);
          ctx.fill();
        } else {
          ctx.fillRect(x, y, colWidth, rowHeight - 22);
        }
        ctx.fillStyle = '#b81d24';
        ctx.font = '800 31px Arial, sans-serif';
        ctx.fillText(monthNames[month], x + 24, y + 45);
        ctx.fillStyle = '#211d1a';
        ctx.font = '600 29px Arial, sans-serif';
        terms.filter(term => term.date.getUTCMonth() === month).forEach((term, index) => {
          const label = dayNames[term.date.getUTCDay()] + ' ' + term.date.getUTCDate() + '. ' +
            (month + 1) + '.' + (term.notes.length ? ' *' : '');
          ctx.fillText(label, x + 24, y + 92 + index * 40);
        });
      }

      let footerY = gridTop + 4 * rowHeight + 18;
      ctx.fillStyle = '#211d1a';
      ctx.font = '700 24px Arial, sans-serif';
      if (notedTerms.length) ctx.fillText('* Poznámky k termínům:', 90, footerY);
      ctx.font = '400 23px Arial, sans-serif';
      notedTerms.forEach(term => {
        footerY += 34;
        ctx.fillText('* ' + term.date.getUTCDate() + '. ' + (term.date.getUTCMonth() + 1) + '. – ' +
          term.notes.map(note => note.text).join(' '), 90, footerY);
      });
      ctx.fillStyle = '#6f675f';
      ctx.font = '400 22px Arial, sans-serif';
      ctx.fillText('Aplikace není zakázkou města ani jeho oficiálním informačním kanálem.', 90, 1692);
      ctx.fillText('Rozhodující jsou informace zveřejněné městem Brumov-Bylnice.', 90, 1726);

      const base64 = canvas.toDataURL('image/jpeg', 0.92).split(',')[1];
      const binary = atob(base64);
      const jpegBytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) jpegBytes[i] = binary.charCodeAt(i);
      const pdf = buildPdfFromJpeg(jpegBytes, canvas.width, canvas.height);
      let binaryPdf = '';
      const chunkSize = 32768;
      for (let i = 0; i < pdf.length; i += chunkSize) {
        binaryPdf += String.fromCharCode.apply(null, pdf.subarray(i, i + chunkSize));
      }
      return 'data:application/pdf;base64,' + btoa(binaryPdf);
    }

    function onlineOverviewHtml() {
      return '<section class="service" aria-labelledby="service-title">' +
        '<div class="service-icon" aria-hidden="true">' +
          '<svg viewBox="0 0 40 40" focusable="false">' +
            '<path class="axis" d="M6 5v29h29"/>' +
            '<path class="bar" d="M12 29v-7"/>' +
            '<path class="bar" d="M19 29V17"/>' +
            '<path class="bar" d="M26 29V20"/>' +
            '<path class="bar" d="M33 29V11"/>' +
            '<path class="trend" d="M10 23l7-6 6 3 9-9"/>' +
            '<circle class="trend-dot" cx="32" cy="11" r="2.4"/>' +
          '</svg>' +
        '</div>' +
        '<div>' +
          '<h2 id="service-title">Online přehled vývozu pro občany</h2>' +
          '<p class="muniport-logo"><img src="https://www.brumov-bylnice.cz/data/editor/761cs_2.png?gcm_date=1790920327" alt="Muniport" loading="lazy"></p>' +
          '<a href="https://www.brumov-bylnice.cz/cs/mesto/odpadove-hospodarstvi/prehled-svozu-odpadu-pro-obcany/" target="_blank" rel="noopener">Jak na to \u2192</a>' +
        '</div>' +
      '</section>';
    }

    const YARD_ITEMS = [
      { accepted: true, label: 'papír a lepenka', keywords: ['papir', 'lepenka', 'karton', 'krabice', 'noviny', 'casopis', 'kniha'] },
      { accepted: true, label: 'nápojové kartony', keywords: ['napojovy karton', 'tetrapak', 'krabice od mleka', 'krabice od dzusu'] },
      { accepted: true, label: 'plasty', keywords: ['plast', 'pet', 'pet lahev', 'igelit', 'folie', 'polystyren'] },
      { accepted: true, label: 'bílé a barevné sklo', keywords: ['sklo', 'sklenice', 'lahev', 'tabulove sklo', 'zrcadlo'] },
      { accepted: true, label: 'kovy', keywords: ['kov', 'zelezo', 'hlinik', 'plechovka', 'srot', 'trubka'] },
      { accepted: true, label: 'jedlé oleje a tuky', note: 'v nepoškozených plastových nádobách, např. PET lahvích', keywords: ['jedly olej', 'kuchynsky olej', 'tuk', 'sadlo', 'fritovaci olej'] },
      { accepted: true, label: 'textil', keywords: ['textil', 'obleceni', 'boty', 'latka', 'povleceni'] },
      { accepted: true, label: 'nebezpečné odpady', keywords: ['nebezpecny', 'barva', 'barvy', 'redidlo', 'rozpoustedlo', 'chemikalie', 'pesticid', 'kyselina', 'motorovy olej', 'olejovy filtr', 'zarivka', 'vybojka', 'rtut'] },
      { accepted: true, label: 'objemný odpad', note: 'po vytřídění a rozebrání; nábytek a sedací soupravy jen v demontovaném stavu', keywords: ['objemny', 'nabytek', 'sedacka', 'sedaci souprava', 'kreslo', 'matrace', 'koberec', 'skrin', 'postel', 'zidle', 'stul'] },
      { accepted: false, label: 'směsný komunální odpad', note: 'patří do popelnice u domu, na sběrné místo ho nenoste', keywords: ['smesny', 'komunalni', 'popelnice'] },
      { accepted: true, label: 'elektrozařízení (zpětný odběr)', keywords: ['elektro', 'lednice', 'lednicka', 'pracka', 'televize', 'televizor', 'pocitac', 'notebook', 'mobil', 'telefon', 'spotrebic', 'mikrovlnka', 'trouba', 'vysavac'] },
      { accepted: true, label: 'baterie a akumulátory (zpětný odběr)', keywords: ['baterie', 'akumulator', 'monoclanky', 'tuzkove'] },
      { accepted: true, label: 'pneumatiky (zpětný odběr)', keywords: ['pneumatika', 'pneumatiky', 'guma', 'gumy'] },
      { accepted: true, label: 'rostlinné zbytky a ořezané části dřevin', keywords: ['rostlinny', 'vetve', 'orez', 'trava', 'listi', 'zahradni odpad', 'bioodpad'] },
      { accepted: true, label: 'dřevo obsahující nebezpečné látky', note: 'na stanovišti za areálem sběrného místa', keywords: ['drevo s nebezpecnymi', 'impregnovane drevo', 'prazce'] },
      { accepted: true, label: 'stavební a demoliční odpad', note: 'jen do 100 kg na nemovitost a rok, za úplatu', keywords: ['stavebni', 'sut', 'cihly', 'beton', 'omitka', 'dlazdice', 'demolicni'] },
      { accepted: true, label: 'funkční věci k opětovnému použití', note: 'drobný nábytek, kuchyňské vybavení, nářadí, hračky, sportovní potřeby', keywords: ['funkcni', 'hracky', 'naradi', 'sportovni', 'kuchynske vybaveni', 'lampa'] },
      { accepted: false, label: 'odpad s azbestem', note: 'není uveden mezi přijímanými druhy; ověřte si postup u obsluhy', keywords: ['azbest', 'eternit'] },
      { accepted: false, label: 'zdravotnický odpad', note: 'není uveden mezi přijímanými druhy', keywords: ['zdravotnicky', 'injekce', 'jehly', 'leky', 'leciva'] },
      { accepted: false, label: 'uhynulá zvířata', note: 'nejsou komunálním odpadem', keywords: ['uhynule zvire', 'kadaver', 'mrtve zvire'] },
      { accepted: false, label: 'žhavý popel', note: 'do sběrných nádob nepatří', keywords: ['zhavý popel', 'zhavy popel'] }
    ];

    function evaluateYardWaste(query) {
      const normalized = normalizeText(query).trim();
      if (normalized.length < 2) return null;
      let best = null;
      YARD_ITEMS.forEach(item => {
        item.keywords.forEach(keyword => {
          const key = normalizeText(keyword);
          if (normalized.includes(key) || key.includes(normalized)) {
            if (!best || key.length > best.keywordLength) best = { item, keywordLength: key.length };
          }
        });
      });
      return best ? best.item : { accepted: null };
    }

    function collectionYardHtml() {
      const hours = [
        ['Pondělí', 'zavřeno'], ['Úterý', '8:30\u201312:00'], ['Středa', '13:00\u201316:00'],
        ['Čtvrtek', 'zavřeno'], ['Pátek', '13:00\u201316:00'], ['Sobota', '9:00\u201312:00']
      ];
      const accepted = [
        'papír, nápojové kartony, plasty, bílé a barevné sklo, kovy',
        'jedlé oleje a tuky v nepoškozených plastových nádobách (např. PET lahvích), textil',
        'nebezpečné odpady',
        'objemný odpad po vytřídění a rozebrání \u2013 nábytek a sedací soupravy jen v demontovaném stavu (zvlášť dřevo, železo, plast)',
        'elektrozařízení, baterie a akumulátory, pneumatiky (zpětný odběr)',
        'rostlinné zbytky a ořezané části dřevin; dřevo obsahující nebezpečné látky na stanovišti za areálem',
        'stavební a demoliční odpad do 100 kg na nemovitost a rok, za úplatu',
        'funkční věci k opětovnému použití \u2013 drobný nábytek, kuchyňské vybavení, nářadí, hračky, sportovní potřeby'
      ];
      return '<section id="sberne-misto" class="collection-yard" aria-labelledby="yard-title">' +
        '<h2 id="yard-title">Sběrné místo</h2>' +
        (todayUtc() <= utcDate(2027, 1, 3)
          ? '<p class="yard-closed-note">Do 3. ledna 2027 je sběrné místo zavřené.</p>'
          : '') +
        '<p class="yard-note">Sběrné místo slouží pouze občanům Brumova-Bylnice (včetně Svatého Štěpána a Sidonie), při odevzdání je nutné předložit doklad totožnosti.</p>' +
        '<div class="yard-grid">' +
          '<div class="yard-contact">' +
            '<h3>Kontakt</h3>' +
            '<p class="contact-line">' + ICONS.pin + '<a href="https://www.google.com/maps/search/?api=1&amp;query=' +
              encodeURIComponent('Sběrné místo Družba 1217, 763 31 Brumov-Bylnice') +
              '" target="_blank" rel="noopener">Družba 1217, 763 31 Brumov-Bylnice</a></p>' +
            '<p class="contact-line">' + ICONS.phone + '<span>Telefon obsluhy: <a href="tel:+420602684750">602 684 750</a></span></p>' +
          '</div>' +
          '<div>' +
            '<h3>Otevírací hodiny</h3>' +
            '<ul class="yard-hours">' + hours.map(([day, time]) =>
              '<li><span>' + day + '</span><span' + (time === 'zavřeno' ? ' class="closed"' : '') + '>' + time + '</span></li>'
            ).join('') + '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="yard-search">' +
          '<label for="yard-waste-input">Berou to na sběrném místě?</label>' +
          '<div class="yard-search-field">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
            '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.8-3.8"></path></svg>' +
            '<input id="yard-waste-input" type="search" enterkeyhint="search" autocomplete="off" placeholder="Např. matrace, pneumatiky, suť…">' +
          '</div>' +
          '<p id="yard-waste-result" class="yard-result" aria-live="polite" hidden></p>' +
        '</div>' +
        '<button class="yard-toggle" type="button" aria-expanded="false" aria-controls="yard-accepted-panel">' +
          '<span>Co zde můžete odložit</span><span class="chevron" aria-hidden="true"></span>' +
        '</button>' +
        '<div id="yard-accepted-panel" class="yard-panel" hidden>' +
          '<ul class="yard-accepted">' + accepted.map(item => '<li>' + item + '</li>').join('') + '</ul>' +
        '</div>' +
        '<p class="yard-source">Informace podle <a href="https://www.brumov-bylnice.cz/cs/urad/odbory-mestskeho-uradu/odbor-sluzby-mesta-1/sberne-misto/" target="_blank" rel="noopener">stránek města Brumov-Bylnice</a> a obecně závazné vyhlášky o obecním systému odpadového hospodářství.</p>' +
      '</section>';
    }

    function renderResults(schedule) {
      const terms = mixedTerms(schedule);
      if (!terms.length) {
        results.innerHTML = '<article class="warning"><h2>V roce 2027 už není další termín</h2>' +
          '<p>Pro adresu <strong>' + escapeHtml(addressLabel()) + '</strong> už harmonogram na rok 2027 další svoz neuvádí.</p></article>' +
          sortedWasteHtml();
        results.hidden = false;
        return;
      }

      const main = terms[0];
      const following = terms.slice(1);
      const mainCalendar = calendarUrl(
        'Svoz směsného odpadu – ' + addressLabel(),
        main.date,
        'Směsný komunální odpad\n' + addressLabel() + ', Brumov-Bylnice\n' + scheduleLabel(schedule) +
          '\nTermín si prosím ověřte na webu města.'
      );

      results.innerHTML =
        '<article class="main-term">' +
          '<div class="main-term-head">' +
            '<p class="eyebrow">Nejbližší svoz směsného odpadu</p>' +
            '<a class="calendar-icon-button" href="' + escapeHtml(mainCalendar) + '" target="_blank" rel="noopener" ' +
            'aria-label="Přidat tento termín do Google Kalendáře" title="Přidat tento termín do Google Kalendáře">' +
            calendarIconSvg() + '</a>' +
          '</div>' +
          '<h2 class="main-date"><span class="weekday">' + escapeHtml(formatWeekday(main.date)) + '</span>' +
          '<span class="date">' + escapeHtml(formatDayMonthYear(main.date)) + '</span></h2>' +
          '<p class="relative">' + escapeHtml(relativeLabel(main.date)) + '</p>' +
          notesHtml(main.notes) +
          '<p class="verify-link"><a href="https://www.brumov-bylnice.cz/cs/mesto/odpadove-hospodarstvi/harmonogram-svozu-smesneho-komunalniho-odpadu-2027/" target="_blank" rel="noopener">Ověřit</a></p>' +
        '</article>' +
        '<div class="term-heading"><h2 class="section-title">Další termíny v roce 2027</h2>' +
          '<div class="carousel-controls">' +
            '<button type="button" data-carousel="-1" aria-label="Předchozí termíny"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button>' +
            '<button type="button" data-carousel="1" aria-label="Další termíny"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg></button>' +
          '</div></div>' +
        '<div class="term-carousel" aria-label="Další termíny svozu v roce 2027">' + following.map(term =>
          '<article class="term-row' + (term.notes.length ? ' has-note" tabindex="0" role="button" aria-expanded="false" aria-label="Zobrazit poznámku k termínu ' + escapeHtml(formatShortDate(term.date)) + '" data-notes="' + encodeURIComponent(term.notes.map(note => note.text).join('\n')) : '') + '">' +
          '<div class="date">' + escapeHtml(formatShortDate(term.date)) + '</div>' +
          '<p class="relative">' + escapeHtml(relativeLabel(term.date)) + '</p>' + termNoteHtml(term.notes) + '</article>'
        ).join('') + '</div>' +
        (inAppBrowser
          ? '<p class="inapp-note">Jste v prohlížeči uvnitř Facebooku, kde ukládání souborů nefunguje. ' +
            '<a href="intent://svozodpad.cz#Intent;scheme=https;package=com.android.chrome;end">Otevřít stránku v prohlížeči</a>, ' +
            'nebo vpravo nahoře klepněte na ⋯ a zvolte „Otevřít v prohlížeči“.</p>'
          : '') +
        '<div class="term-actions">' +
          '<a class="save-calendar-button" data-ics-calendar="' + schedule + '" download="svoz-odpadu-2027-' + fileSlug(addressLabel()) + '.ics" ' +
          'href="data:text/calendar;charset=utf-8,' + encodeURIComponent(calendarIcs(schedule)) + '">Uložit do kalendáře</a>' +
          '<a class="print-calendar-link" download="kalendar-svozu-2027-' + fileSlug(addressLabel()) + '.pdf" ' +
          'href="#" data-print-calendar="' + schedule + '">Uložit v PDF</a>' +
        '</div>' +
        onlineOverviewHtml();
      results.hidden = false;
    }

    document.addEventListener('click', event => {
      if (!event.target.closest('.term-row.has-note')) closeFloatingTooltip();
    });
    document.addEventListener('scroll', closeFloatingTooltip, true);
    window.addEventListener('resize', closeFloatingTooltip);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeSymbolModal();
    });

    results.addEventListener('keydown', event => {
      const termCard = event.target.closest('.term-row.has-note');
      if (termCard && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        termCard.click();
      }
    });

    input.addEventListener('focus', () => {
      const parsed = parseAddress(input.value);
      if (!exactStreet(parsed.streetQuery)) renderSuggestions();
    });
    input.addEventListener('click', () => {
      const parsed = parseAddress(input.value);
      if (!exactStreet(parsed.streetQuery)) renderSuggestions();
    });
    input.addEventListener('input', handleInput);

    input.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (suggestions.hidden) renderSuggestions();
        if (!currentMatches.length) return;
        activeIndex = event.key === 'ArrowDown'
          ? (activeIndex + 1) % currentMatches.length
          : (activeIndex - 1 + currentMatches.length) % currentMatches.length;
        updateActiveDescendant();
      } else if (event.key === 'Enter') {
        event.preventDefault();
        const parsed = parseAddress(input.value);
        const exact = exactStreet(parsed.streetQuery);
        if (exact) {
          applyAddress(exact, parsed.cp, true);
          closeSuggestions();
        } else {
          const chosen = currentMatches[activeIndex] || currentMatches[0];
          if (chosen) chooseSuggestion(chosen);
        }
        input.blur();
      } else if (event.key === 'Escape') {
        closeSuggestions();
      }
    });

    // Výběr až při puštění prstu/myši bez posunu, aby šlo v seznamu na mobilu scrollovat.
    let suggestionPointer = null;
    suggestions.addEventListener('pointerdown', event => {
      const itemElement = event.target.closest('.suggestion');
      suggestionPointer = itemElement
        ? { index: Number(itemElement.dataset.index), x: event.clientX, y: event.clientY }
        : null;
    });
    suggestions.addEventListener('pointerup', event => {
      if (!suggestionPointer) return;
      const moved = Math.hypot(event.clientX - suggestionPointer.x, event.clientY - suggestionPointer.y);
      const item = currentMatches[suggestionPointer.index];
      suggestionPointer = null;
      if (moved < 10 && item) chooseSuggestion(item);
    });
    suggestions.addEventListener('pointercancel', () => { suggestionPointer = null; });

    document.addEventListener('pointerdown', event => {
      if (!event.target.closest('.field')) closeSuggestions();
    });

    clearButton.addEventListener('click', clearAddress);



    // V prohlížeči uvnitř Facebooku/Instagramu stahování souborů nefunguje,
    // tam soubor nabídneme přes systémové sdílení.
    const inAppBrowser = /FBAN|FBAV|Instagram|Messenger/i.test(navigator.userAgent);
    async function shareFile(file) {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: file.name }); return true; }
        catch (error) { return error.name === 'AbortError'; }
      }
      return false;
    }
    function dataUrlToFile(dataUrl, name, type) {
      const base64 = dataUrl.split(',')[1];
      const bytes = atob(base64);
      const array = new Uint8Array(bytes.length);
      for (let i = 0; i < bytes.length; i++) array[i] = bytes.charCodeAt(i);
      return new File([array], name, { type });
    }

    document.addEventListener('click', event => {
      const icsLink = event.target.closest('[data-ics-calendar]');
      if (icsLink && inAppBrowser) {
        event.preventDefault();
        const file = new File([calendarIcs(icsLink.dataset.icsCalendar)],
          icsLink.getAttribute('download'), { type: 'text/calendar' });
        shareFile(file).then(shared => {
          if (!shared) alert('V prohlížeči uvnitř Facebooku nejde soubor uložit. Otevřete prosím stránku svozodpad.cz v běžném prohlížeči (vpravo nahoře ⋯ → Otevřít v prohlížeči) a zkuste to tam.');
        });
        return;
      }
      const printCalendarLink = event.target.closest('[data-print-calendar]');
      if (printCalendarLink && inAppBrowser) {
        event.preventDefault();
        const file = dataUrlToFile(printCalendarDataUrl(printCalendarLink.dataset.printCalendar),
          printCalendarLink.getAttribute('download'), 'application/pdf');
        shareFile(file).then(shared => {
          if (!shared) alert('V prohlížeči uvnitř Facebooku nejde soubor uložit. Otevřete prosím stránku svozodpad.cz v běžném prohlížeči (vpravo nahoře ⋯ → Otevřít v prohlížeči) a zkuste to tam.');
        });
        return;
      }
      if (printCalendarLink && printCalendarLink.getAttribute('href') === '#') {
        printCalendarLink.href = printCalendarDataUrl(printCalendarLink.dataset.printCalendar);
        return;
      }
      const carouselButton = event.target.closest('[data-carousel]');
      if (carouselButton) {
        const carousel = results.querySelector('.term-carousel');
        carousel.scrollBy({
          left: Number(carouselButton.dataset.carousel) * carousel.clientWidth * 0.8,
          behavior: 'smooth'
        });
        return;
      }
      const termCard = event.target.closest('.term-row.has-note');
      if (termCard) {
        const wasOpen = termCard.getAttribute('aria-expanded') === 'true';
        closeFloatingTooltip();
        if (!wasOpen) {
          const tooltip = document.createElement('div');
          tooltip.className = 'floating-tooltip';
          tooltip.setAttribute('role', 'tooltip');
          tooltip.innerHTML = decodeURIComponent(termCard.dataset.notes)
            .split('\n').map(text => '<p>' + escapeHtml(text) + '</p>').join('');
          document.body.appendChild(tooltip);
          const cardRect = termCard.getBoundingClientRect();
          const tooltipRect = tooltip.getBoundingClientRect();
          const left = Math.max(12, Math.min(cardRect.left, window.innerWidth - tooltipRect.width - 12));
          let top = cardRect.bottom + 8;
          if (top + tooltipRect.height > window.innerHeight - 12) {
            top = Math.max(12, cardRect.top - tooltipRect.height - 8);
          }
          tooltip.style.left = left + 'px';
          tooltip.style.top = top + 'px';
          termCard.setAttribute('aria-expanded', 'true');
        }
        return;
      }

      if (event.target.closest('[data-symbol-close]')) {
        closeSymbolModal();
        return;
      }
      const symbolToggle = event.target.closest('.symbol-toggle');
      if (symbolToggle) {
        const panel = symbolToggle.closest('.symbol-legend').querySelector('.symbol-panel');
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        symbolToggle.setAttribute('aria-expanded', String(willOpen));
        return;
      }
      const symbolChip = event.target.closest('.symbol-chip');
      if (symbolChip) {
        const legend = symbolChip.closest('.symbol-legend');
        const symbols = PACKAGING_SYMBOL_GROUPS.flatMap(group => group.symbols.map(symbol => ({ group, symbol })));
        const entry = symbols[Number(symbolChip.dataset.symbolIndex)];
        if (!legend || !entry) return;
        legend.querySelectorAll('.symbol-chip').forEach(chip => {
          const selected = chip === symbolChip;
          chip.classList.toggle('is-selected', selected);
          chip.setAttribute('aria-pressed', String(selected));
        });
        openSymbolModal(entry, symbolChip);
        return;
      }
      const yardToggle = event.target.closest('.yard-toggle');
      if (yardToggle) {
        const panel = document.getElementById(yardToggle.getAttribute('aria-controls'));
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        yardToggle.setAttribute('aria-expanded', String(willOpen));
        return;
      }
      const button = event.target.closest('.where-button');
      if (!button) return;
      const row = button.closest('.sorted-row');
      const panel = button.classList.contains('guide-button')
        ? row.querySelector('.sorting-panel')
        : row.querySelector('.station-panel');
      const willOpen = panel.hidden;
      document.querySelectorAll('.station-panel, .sorting-panel').forEach(item => { item.hidden = true; });
      document.querySelectorAll('.where-button').forEach(item => item.setAttribute('aria-expanded', 'false'));
      panel.hidden = !willOpen;
      button.setAttribute('aria-expanded', String(willOpen));
      if (willOpen && panel.classList.contains('station-panel')) {
        initVirtualMap(panel.querySelector('.virtual-map'));
      }
    });



    document.addEventListener('input', event => {
      if (event.target.id !== 'yard-waste-input') return;
      const resultBox = document.getElementById('yard-waste-result');
      const result = evaluateYardWaste(event.target.value);
      if (!result) {
        resultBox.hidden = true;
        return;
      }
      resultBox.hidden = false;
      if (result.accepted === true) {
        resultBox.className = 'yard-result yes';
        resultBox.textContent = '\u2713 Ano, berou: ' + result.label + (result.note ? ' (' + result.note + ')' : '') + '.';
      } else if (result.accepted === false) {
        resultBox.className = 'yard-result no';
        resultBox.textContent = '\u00d7 Ne, neberou: ' + result.label + (result.note ? ' \u2013 ' + result.note : '') + '.';
      } else {
        resultBox.className = 'yard-result unknown';
        resultBox.textContent = '? Tento druh odpadu není v seznamu uveden. Ověřte si to prosím u obsluhy na telefonu 602 684 750.';
      }
    });

    function restoreAddress() {
      try {
        let saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        if (!saved) {
          const old = JSON.parse(localStorage.getItem(OLD_STORAGE_KEY) || 'null');
          if (old && old.street) {
            const oldCp = /^\d+$/.test(String(old.cp || '')) ? Number(old.cp) : null;
            saved = { street: old.street, cp: oldCp };
          }
        }
        if (!saved || !saved.street) return false;
        const item = STREETS.find(candidate => candidate.name === saved.street);
        if (!item) return false;
        input.value = item.name + (saved.cp ? ' ' + saved.cp : '');
        applyAddress(item, saved.cp || null, false);
        clearButton.hidden = false;
        return true;
      } catch (error) {
        return false;
      }
    }


    function mobileCollectionHtml() {
      return '<section class="info-section" aria-labelledby="mobile-title">' +
        '<h2 id="mobile-title">Mobilní svoz nebezpečného odpadu</h2>' +
        '<p class="yard-note">Město jednou ročně pořádá mobilní svoz nebezpečných odpadů a zpětný odběr vysloužilých elektrozařízení. ' +
        'Termín pro rok 2027 zatím není stanoven; poslední svoz proběhl v sobotu 6. června 2026.</p>' +
        '<button class="yard-toggle" type="button" aria-expanded="false" aria-controls="mobile-panel">' +
          '<span>Co při mobilním svozu vybírají</span><span class="chevron" aria-hidden="true"></span>' +
        '</button>' +
        '<div id="mobile-panel" class="yard-panel" hidden>' +
          '<div class="yard-grid">' +
            '<div><h3>Co lze odevzdat</h3><ul class="yard-accepted">' +
              '<li>staré elektrospotřebiče a elektroniku, lednice, pračky a další bílé zboží (pokud možno kompletní)</li>' +
              '<li>zářivky, výbojky a jiné světelné zdroje</li>' +
              '<li>barvy, ředidla, oleje, chemikálie a pesticidy</li>' +
              '<li>baterie, akumulátory a olejové filtry</li>' +
              '<li>drobné nebezpečné odpady z domácností</li>' +
            '</ul></div>' +
            '<div><h3>Co nelze odevzdat</h3><ul class="yard-accepted">' +
              '<li>stavební odpady a materiály s obsahem azbestu</li>' +
              '<li>komunální, tříděný, bio ani objemný odpad</li>' +
              '<li>nebezpečný zdravotnický odpad</li>' +
              '<li>použité pneumatiky (ty lze odevzdat na sběrném místě)</li>' +
            '</ul></div>' +
          '</div>' +
        '</div>' +
        '<p class="yard-source">Informace podle <a href="https://www.brumov-bylnice.cz/cs/mesto/odpadove-hospodarstvi/mobilni-svoz-nebezpecnych-odpadu-6-cervna-2026/" target="_blank" rel="noopener">stránek města Brumov-Bylnice</a>. Aktuální termín a stanoviště pro rok 2027 město zveřejní na svém webu.</p>' +
      '</section>';
    }

    function scrapyardHtml() {
      const hours = [
        ['Pondělí', '7:00\u201315:00'], ['Úterý', '7:00\u201316:00'], ['Středa', '7:00\u201314:00'],
        ['Čtvrtek', '7:00\u201316:00'], ['Pátek', '7:00\u201314:00']
      ];
      return '<section class="info-section" aria-labelledby="scrap-title">' +
        '<h2 id="scrap-title">Kovošrot \u2013 výkup kovů</h2>' +
        '<p class="yard-note">Provozovna Metalšrot Tlumačov vykupuje železný šrot a barevné kovy. Na rozdíl od sběrného místa za odevzdaný kov dostanete zaplaceno.</p>' +
        '<div class="yard-grid">' +
          '<div class="yard-contact">' +
            '<h3>Kontakt</h3>' +
            '<p class="contact-line">' + ICONS.pin + '<a href="https://www.google.com/maps/search/?api=1&amp;query=' +
              encodeURIComponent('Metalšrot Tlumačov Nádražní, 763 31 Brumov-Bylnice') +
              '" target="_blank" rel="noopener">Nádražní, 763 31 Brumov-Bylnice</a></p>' +
            '<p class="contact-line">' + ICONS.phone + '<span>Telefon: <a href="tel:+420577330539">577 330 539</a>, mobil: <a href="tel:+420606022856">606 022 856</a></span></p>' +
            '<p class="contact-line">' + ICONS.mail + '<span>E-mail: <a href="mailto:brumov@metalsrot.cz">brumov@metalsrot.cz</a></span></p>' +
          '</div>' +
          '<div>' +
            '<h3>Otevírací hodiny</h3>' +
            '<ul class="yard-hours">' + hours.map(([day, time]) =>
              '<li><span>' + day + '</span><span>' + time + '</span></li>'
            ).join('') + '</ul>' +
          '</div>' +
        '</div>' +
        '<p class="yard-source">Informace podle <a href="https://metalsrot.cz/provozy/" target="_blank" rel="noopener">stránek Metalšrot Tlumačov</a>.</p>' +
      '</section>';
    }


    // Odhad kg na osobu a rok podle dat VISOH2 a města; úspora 6 Kč za každý kg,
    // který neskončí ve směsném odpadu (nad minimální poplatek).
    const SORTER_ITEMS = {
      'Plasty': { kg: 20, next: 'Z PET lahví vznikají nové lahve a fleecové mikiny.' },
      'Papír': { kg: 20, next: 'Papír se recykluje až sedmkrát.' },
      'Sklo': { kg: 20, next: 'Sklo se recykluje donekonečna.' },
      'Bioodpad': { kg: 50, next: 'Z bioodpadu je kompost místo zápachu na skládce.' },
      'Kovy a plechovky': { kg: 5, next: 'Plechovka se recyklací vyrobí s 95% úsporou energie.' },
      'Nápojové kartony': { kg: 2, next: 'Z kartonů se vyrábějí stavební desky.' },
      'Elektro a baterie': { kg: 5, next: 'Z elektra se získávají vzácné kovy.' },
      'Nebezpečný odpad': { kg: 1, next: 'Chemikálie v popelnici ohrožují půdu i vodu.' },
      'Textil': { kg: 3, next: 'Oblečení může ještě někomu posloužit.' }
    };

    const SORTER_LEVELS = [
      { max: 0, emoji: '\u{1F5D1}\uFE0F', title: 'Špatný třídič',
        text: 'Netřídíte vůbec. Všechno platíte dvakrát, v ceně výrobku i za odvoz na skládku.' },
      { max: 2, emoji: '\u{1F331}', title: 'Slabý třídič',
        text: 'Třídíte málo, většina využitelného odpadu vám končí v popelnici.' },
      { max: 4, emoji: '\u{1F33F}', title: 'Průměrný třídič',
        text: 'Základ máte, ale na zákonný cíl 60 % to zatím nestačí.' },
      { max: 6, emoji: '\u{1F333}', title: 'Dobrý třídič',
        text: 'Třídíte dostatečně, popelnice se vám znatelně odlehčila.' },
      { max: 8, emoji: '\u{1F3C5}', title: 'Skvělý třídič',
        text: 'Třídíte skoro všechno, popelnice je téměř prázdná.' },
      { max: 9, emoji: '\u{1F451}', title: 'Král třídičů',
        text: 'Třídíte úplně všechno. Město i příroda vám děkují.' }
    ];

    function renderSorter() {
      const chips = [...document.querySelectorAll('#sorter-chips .sorter-chip')];
      const selected = chips.filter(chip => chip.getAttribute('aria-pressed') === 'true')
        .map(chip => chip.textContent.trim());
      const missing = chips.filter(chip => chip.getAttribute('aria-pressed') !== 'true')
        .map(chip => chip.textContent.trim());
      const count = selected.length;
      const level = SORTER_LEVELS.find(item => count <= item.max);
      document.getElementById('sorter-emoji').textContent = level.emoji;
      document.getElementById('sorter-title-text').textContent =
        level.title + ' (' + count + ' z 9)';

      const kg = selected.reduce((sum, name) => sum + (SORTER_ITEMS[name]?.kg || 0), 0);
      let text = level.text;
      if (kg > 0) {
        text += ' Vytřídíte asi ' + kg + ' kg na osobu ročně, to je zhruba ' +
          (kg * 6) + ' Kč, které nezaplatíte za směsný odpad.';
      }
      document.getElementById('sorter-text').textContent = text;

    }

    document.addEventListener('click', event => {
      const button = event.target.closest('.stat-tab-button');
      if (!button) return;
      const panel = button.nextElementSibling;
      const willOpen = panel.hidden;
      document.querySelectorAll('.stat-tab-panel').forEach(item => { item.hidden = true; });
      document.querySelectorAll('.stat-tab-button').forEach(item => item.setAttribute('aria-expanded', 'false'));
      if (willOpen) {
        panel.hidden = false;
        button.setAttribute('aria-expanded', 'true');
      }
    });

    document.getElementById('sorter-chips').addEventListener('click', event => {
      const chip = event.target.closest('.sorter-chip');
      if (!chip) return;
      chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
      renderSorter();
    });
    renderSorter();

    document.getElementById('always-visible').innerHTML = sortedWasteHtml() + collectionYardHtml() + mobileCollectionHtml() + scrapyardHtml();
    // Plovoucí menu pro rychlou orientaci na mobilu.
    (function initFloatingNav() {
      const nav = document.querySelector('.floating-nav');
      if (!nav) return;
      const items = Array.from(nav.querySelectorAll('.floating-nav-item'));
      const targets = items.map(item => document.getElementById(item.dataset.target)).filter(Boolean);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      function setActive(id) {
        items.forEach(item => {
          const active = item.dataset.target === id;
          item.classList.toggle('active', active);
          if (active) item.setAttribute('aria-current', 'true');
          else item.removeAttribute('aria-current');
        });
      }
      items.forEach(item => item.addEventListener('click', () => {
        const target = document.getElementById(item.dataset.target);
        if (!target) return;
        setActive(item.dataset.target);
        if (item.dataset.target === 'terminy') {
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        } else {
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
      }));
      let ticking = false;
      function updateActive() {
        ticking = false;
        let current = targets[0];
        targets.forEach(target => {
          if (target.getBoundingClientRect().top <= 150) current = target;
        });
        if (current) setActive(current.id);
      }
      window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(updateActive); }
      }, { passive: true });
      updateActive();

      // Při psaní do pole (klávesnice) menu schovat, ať nepřekáží.
      document.addEventListener('focusin', event => {
        if (event.target.matches('input, textarea, select')) nav.classList.add('hidden-by-keyboard');
      });
      document.addEventListener('focusout', event => {
        if (event.target.matches('input, textarea, select')) nav.classList.remove('hidden-by-keyboard');
      });
    })();

    const restored = restoreAddress();
    if (!restored && window.matchMedia('(pointer: fine)').matches) input.focus();
