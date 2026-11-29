(function () {
    /* ---------- Sprite pixel art (16x16) delle card ---------- */
    var SPRITES = {
        frog: {
            pal: { g: '#2fbf71', w: '#ffffff', k: '#111111', d: '#14663d', l: '#a8f0c4' },
            rows: [
                '................',
                '...ggg....ggg...',
                '..gwwwg..gwwwg..',
                '..gwkwg..gwkwg..',
                '..gggggggggggg..',
                '.gggggggggggggg.',
                '.ggddddddddddgg.',
                '.gggggggggggggg.',
                '..gggggggggggg..',
                '..gllllllllllg..',
                '..gllllllllllg..',
                'gggllllllllllggg',
                'ggg.gllllllg.ggg',
                'gg..gg....gg..gg',
                'ggg.ggg..ggg.ggg',
                '................'
            ]
        },
        invader: {
            pal: { '#': '#7dff9b' },
            rows: [
                '................',
                '................',
                '................',
                '................',
                '....#.....#.....',
                '.....#...#......',
                '....#######.....',
                '...##.###.##....',
                '..###########...',
                '..#.#######.#...',
                '..#.#.....#.#...',
                '.....##.##......',
                '................',
                '................',
                '................',
                '................'
            ]
        },
        tetris: {
            pal: { y: '#ffd166', p: '#c77dff', r: '#ff5d5d' },
            rows: [
                '....yyy.yyy.....',
                '....yyy.yyy.....',
                '....yyy.yyy.....',
                '................',
                'ppp.ppp.ppp.rrr.',
                'ppp.ppp.ppp.rrr.',
                'ppp.ppp.ppp.rrr.',
                '................',
                '....ppp.rrr.rrr.',
                '....ppp.rrr.rrr.',
                '....ppp.rrr.rrr.',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        },
        snake: {
            pal: { g: '#52d273', h: '#9bf5a8', k: '#111111', a: '#ff4d4d' },
            rows: [
                '................',
                '............aa..',
                '............aa..',
                '................',
                '....ggggggggkh..',
                '....gggggggghh..',
                '....gg..........',
                '....gg..........',
                '....gggggggggg..',
                '....gggggggggg..',
                '..........gg....',
                '..........gg....',
                '....gggggggggg..',
                '....gggggggggg..',
                '................',
                '................'
            ]
        },
        tiles: {
            pal: { a: '#eee4da', b: '#f2b179', c: '#f67c5f', d: '#edc22e' },
            rows: [
                'aaaaaaa.bbbbbbb.',
                'aaaaaaa.bbbbbbb.',
                'aaaaaaa.bbbbbbb.',
                'aaaaaaa.bbbbbbb.',
                'aaaaaaa.bbbbbbb.',
                'aaaaaaa.bbbbbbb.',
                'aaaaaaa.bbbbbbb.',
                '................',
                'ccccccc.ddddddd.',
                'ccccccc.ddddddd.',
                'ccccccc.ddddddd.',
                'ccccccc.ddddddd.',
                'ccccccc.ddddddd.',
                'ccccccc.ddddddd.',
                'ccccccc.ddddddd.',
                '................'
            ]
        },
        barrel: {
            pal: { b: '#c26a2e', o: '#ffd27a', r: '#ff7a90' },
            rows: [
                '................',
                '................',
                '....bbbbbbbb....',
                '...bbbbbbbbbb...',
                '..bbbbbbbbbbbb..',
                '..oooooooooooo..',
                '..bbbbbbbbbbbb..',
                '..bbbbbbbbbbbb..',
                '..bbbbbbbbbbbb..',
                '..oooooooooooo..',
                '..bbbbbbbbbbbb..',
                '...bbbbbbbbbb...',
                '....bbbbbbbb....',
                'rrrrrrrrrrrrrrrr',
                'rr..rr..rr..rr..',
                'rrrrrrrrrrrrrrrr'
            ]
        },
        pacman: {
            pal: { y: '#ffe14d', d: '#fff2b0' },
            rows: [
                '................',
                '....yyyyyy......',
                '..yyyyyyyyyy....',
                '.yyyyyyyyyyy....',
                '.yyyyyyyyyy.....',
                'yyyyyyyyy.......',
                'yyyyyyy.........',
                'yyyyy.....dd..dd',
                'yyyyyyy.........',
                'yyyyyyyyy.......',
                '.yyyyyyyyyy.....',
                '.yyyyyyyyyyy....',
                '..yyyyyyyyyy....',
                '....yyyyyy......',
                '................',
                '................'
            ]
        },
        outrun: {
            pal: {
                R: '#d84a30',
                S: '#ff8a65',
                W: '#5dcaa5',
                T: '#161824',
                L: '#ffd166',
                B: '#f2f2f7'
            },
            rows: [
                '................',
                '................',
                '.....WWWWWW.....',
                '....WSSSSSSW....',
                '....WRRRRRRW....',
                '...RRRRRRRRRR...',
                '..RRRRRRRRRRRR..',
                '.TRRLLRRRRLLRRT.',
                '.TRRRRRBBRRRRRT.',
                '.TRRRRRRRRRRRRT.',
                '.TT..RRRRRR..TT.',
                '.TT..........TT.',
                '................',
                '................',
                '................',
                '................'
            ]
        }
    };

    document.querySelectorAll('canvas.sprite').forEach(function (cv) {
        var s = SPRITES[cv.dataset.sprite];
        if (!s) return;
        var ctx = cv.getContext('2d');
        s.rows.forEach(function (row, y) {
            for (var x = 0; x < row.length; x++) {
                var c = s.pal[row[x]];
                if (c) { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); }
            }
        });
    });

    /* ---------- Scena animata nello schermo CRT ---------- */
    var cv = document.getElementById('scene');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var W = cv.width, LANE = 54;

    var GHOST = [
        '....######....',
        '..##########..',
        '.############.',
        '.############.',
        '##############',
        '##############',
        '##############',
        '##############',
        '##############',
        '##############',
        '##############',
        '##############',
        '##.###..###.##',
        '#...##..##...#'
    ];

    function drawGhost(cx, scared, dir) {
        var x = Math.round(cx - 7), y = LANE - 7;
        ctx.fillStyle = scared ? '#2d3bff' : '#ff4d4d';
        GHOST.forEach(function (row, j) {
            for (var i = 0; i < 14; i++) if (row[i] === '#') ctx.fillRect(x + i, y + j, 1, 1);
        });
        if (scared) {
            ctx.fillStyle = '#ffb8d9';
            ctx.fillRect(x + 4, y + 5, 2, 2);
            ctx.fillRect(x + 8, y + 5, 2, 2);
        } else {
            ctx.fillStyle = '#fff';
            ctx.fillRect(x + 3, y + 4, 3, 4);
            ctx.fillRect(x + 8, y + 4, 3, 4);
            ctx.fillStyle = '#1a2cff';
            var p = dir > 0 ? 1 : 0;
            ctx.fillRect(x + 3 + p, y + 6, 2, 2);
            ctx.fillRect(x + 8 + p, y + 6, 2, 2);
        }
    }

    function drawPac(cx, cy, r, dir, mouth) {
        var base = dir > 0 ? 0 : Math.PI;
        ctx.fillStyle = '#ffe14d';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, base + mouth, base + Math.PI * 2 - mouth);
        ctx.closePath();
        ctx.fill();
    }

    function drawMaze() {
        ctx.strokeStyle = '#2b36c9';
        ctx.lineWidth = 1;
        [14.5, 76.5, 138.5].forEach(function (x) {
            ctx.strokeRect(x, 22.5, 40, 18);
            ctx.strokeRect(x, 68.5, 40, 18);
        });
    }

    var dir = 1, x = -12, tick = 0, eatenAt = -1, eatenX = 0;

    function render() {
        ctx.fillStyle = '#05050d';
        ctx.fillRect(0, 0, cv.width, cv.height);
        drawMaze();

        // puntini ancora da mangiare
        ctx.fillStyle = '#ffd9a8';
        for (var dx = 8; dx < W; dx += 12) {
            var eaten = dir > 0 ? dx < x : dx > x;
            if (!eaten) ctx.fillRect(dx - 1, LANE - 1, 2, 2);
        }

        // fantasma: dietro a Pac-Man all'inizio, in fuga dopo la pillola
        var scared = dir < 0;
        var gap = scared ? Math.max(0, 36 - (W + 12 - x) * 0.18) : 30;
        if (scared && gap < 7 && eatenAt < 0) { eatenAt = tick; eatenX = x - 8; }
        if (!(scared && eatenAt >= 0)) drawGhost(x - gap, scared, dir);

        var mouth = (Math.sin(tick * 0.35) + 1) / 2 * 0.7 + 0.05;
        drawPac(x, LANE, 7, dir, mouth);

        if (eatenAt >= 0 && tick - eatenAt < 45) {
            ctx.fillStyle = '#5dd9ff';
            ctx.font = '8px "Press Start 2P", monospace';
            ctx.fillText('200', Math.round(eatenX - 8), LANE + 3);
        }

        // vite
        drawPac(10, 98, 4, 1, 0.5);
        drawPac(22, 98, 4, 1, 0.5);
    }

    function step() {
        tick++;
        x += dir * (dir > 0 ? 0.8 : 1.0);
        if (dir > 0 && x > W + 44) { dir = -1; x = W + 12; eatenAt = -1; }
        else if (dir < 0 && x < -44) { dir = 1; x = -12; eatenAt = -1; }
    }

    render();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { x = 88; render(); return; }

    function loop() { step(); render(); requestAnimationFrame(loop); }
    requestAnimationFrame(loop);
})();