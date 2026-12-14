/* 静态演示版脚本：登录态、搜索跳转、服务端按钮降级提示 */
(function () {
    var STORE_KEY = 'campusclub.user';
    var mem = null;

    function readUser() {
        try {
            var s = localStorage.getItem(STORE_KEY);
            return s ? JSON.parse(s) : null;
        } catch (e) { return mem; }
    }
    function writeUser(u) {
        mem = u;
        try {
            if (u) localStorage.setItem(STORE_KEY, JSON.stringify(u));
            else localStorage.removeItem(STORE_KEY);
        } catch (e) {}
    }
    function clearUser() { writeUser(null); }

    var ACCOUNTS = {
        '32024210016': { pwd: '123456', name: '金可欣', role: '学生', home: 's_default.html' },
        'club09': { pwd: '123456', name: '摄影协会社长', role: '社长', home: 'c_default.html' },
        'jinkexin': { pwd: '123456', name: '金可欣', role: '管理员', home: 'a_default.html' },
        'club01': { pwd: '123456', name: '程序设计协会社长', role: '社长', home: 'c_default.html' }
    };

    function toast(msg) {
        var el = document.getElementById('demoToast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'demoToast';
            el.style.cssText = 'position:fixed;left:50%;bottom:48px;transform:translateX(-50%);' +
                'background:rgba(23,45,80,.94);color:#fff;font-size:13px;line-height:1.6;padding:10px 18px;' +
                'border-radius:8px;z-index:9999;max-width:80vw;text-align:center;' +
                'box-shadow:0 8px 24px rgba(10,25,50,.22);opacity:0;transition:opacity .18s;pointer-events:none;';
            document.body.appendChild(el);
        }
        el.textContent = msg;
        el.style.opacity = '1';
        clearTimeout(el._t);
        el._t = setTimeout(function () { el.style.opacity = '0'; }, 2200);
    }

    /* 页头登录态 */
    function paintHeader() {
        var u = readUser();
        var el = document.querySelector('.header-user .user-login');
        if (!u || !el) return;
        el.textContent = u.name;
        el.href = u.home;
        el.title = u.role + ' · 点击进入工作台';
        el.style.cssText = 'color:#17457f;font-weight:600;';
    }

    /* 登录页 */
    function bindLogin() {
        var form = document.getElementById('form1');
        if (!form) return;
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var u = (document.getElementById('txtUser').value || '').trim();
            var p = document.getElementById('txtPwd').value || '';
            var acc = ACCOUNTS[u];
            if (!acc && /^\d{11}$/.test(u)) {
                acc = { pwd: '123456', name: '演示学生', role: '学生', home: 's_default.html' };
            }
            if (!acc) { toast('账号不存在。学生用学号，社长用 club09，管理员用 jinkexin。'); return; }
            if (p !== acc.pwd) { toast('密码不正确。演示密码为 123456。'); return; }
            writeUser({ name: acc.name, role: acc.role, home: acc.home });
            location.href = acc.home;
        });
        /* 退出登录：清掉登录态 */
        var out = document.querySelectorAll('[data-logout]');
        for (var i = 0; i < out.length; i++) {
            out[i].addEventListener('click', function () { clearUser(); });
        }
    }

    /* 搜索框 */
    function bindSearch() {
        var box = document.getElementById('txtSearch');
        if (!box) return;
        var form = box.form;
        if (!form) return;
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var kw = box.value.trim();
            location.href = 'search.html' + (kw ? '?kw=' + encodeURIComponent(kw) : '');
        });
        box.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') { e.preventDefault(); form.dispatchEvent(new Event('submit', { cancelable: true })); }
        });
    }

    document.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a') : null;
        if (a && a.getAttribute('data-demo')) {
            e.preventDefault();
            toast(a.getAttribute('data-demo'));
            return;
        }
        if (a && a.classList && a.classList.contains('user-login') && a.getAttribute('href') === 'login.html') {
            clearUser();
        }
        var btn = e.target.closest ? e.target.closest('input[type=submit], button[type=submit]') : null;
        if (btn && !btn.form) { e.preventDefault(); toast('静态演示版不执行服务端操作'); }
    }, true);

    document.addEventListener('submit', function (e) {
        if (e.target.id === 'form1' && document.getElementById('txtUser')) return; /* 登录页已单独处理 */
        if (document.getElementById('txtSearch') && e.target.contains(document.getElementById('txtSearch'))) return;
        e.preventDefault();
        toast('静态演示版不提交表单；审批、发稿、入社申请请在完整版中演示');
    }, true);

    document.addEventListener('DOMContentLoaded', function () {
        paintHeader();
        bindLogin();
        bindSearch();
    });
})();
