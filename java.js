
    // initial year
    document.getElementById('year').textContent = new Date().getFullYear();

    // theme toggle with localStorage
    const themeBtn = document.getElementById('themeBtn');
    const root = document.documentElement;
    function setTheme(t){
      if(t === 'dark') root.setAttribute('data-theme','dark');
      else root.removeAttribute('data-theme');
      localStorage.setItem('theme', t);
      themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
    }
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    themeBtn.addEventListener('click', () => {
      const now = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(now);
    });

    // mobile drawer
    const drawer = document.getElementById('drawer');
    const menuBtn = document.getElementById('menuBtn');
    menuBtn.addEventListener('click', () => {
      const open = drawer.style.display === 'block';
      if(open) closeDrawer(); else openDrawer();
    });
    function openDrawer(){ drawer.style.display='block'; menuBtn.setAttribute('aria-expanded','true'); }
    function closeDrawer(){ drawer.style.display='none'; menuBtn.setAttribute('aria-expanded','false'); }

    // contact form basic validation
    const form = document.getElementById('contactForm');
    const formMsg = document.getElementById('formMsg');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formMsg.textContent = '';
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name || !email || !message){
        formMsg.textContent = 'من فضلك املأ كل الحقول.';
        return;
      }
      // simple email regex
      const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      if(!re.test(email)){
        formMsg.textContent = 'الرجاء إدخال بريد إلكتروني صالح.';
        return;
      }
      // simulate successful send
      formMsg.textContent = 'جارٍ الإرسال...';
      setTimeout(() => {
        formMsg.textContent = 'تم الإرسال! سأتواصل معك قريبًا.';
        form.reset();
      }, 800);
    });

    // utilities
    function openDemo(url){
      if(url === '#' || url === '') alert('مثال عرض مشروع — قم باستبدال الرابط بالرابط الحقيقي.');
      else window.open(url, '_blank');
    }
    function copyText(txt){
      navigator.clipboard?.writeText(txt).then(()=> {
        alert('تم نسخ الرابط.');
      }).catch(()=> {
        prompt('انسخ الرابط يدوياً:', txt);
      });
    }

    // close drawer on click outside
    drawer.addEventListener('click', (e) => {
      if(e.target === drawer) closeDrawer();
    });

