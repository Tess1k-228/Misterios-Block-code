(function() {
  'use strict';
  const $ = id => document.getElementById(id);
  const STORAGE_KEY = 'misteriosBlock_v1_save';

  // === 1. Сброс прогресса ===
  function bindReset() {
    const btn = $('resetProgressBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      if (!confirm('Точно сбросить ВЕСЬ прогресс? Это необратимо!')) return;
      
      // Удаляем все ключи
      [
        STORAGE_KEY,
        'misterios_login_cal',
        'misterios_code_attempts',
        'misterios_player_id',
        'misterios_lucky_date',
        'misterios_skin',
        'misterios_theme',
        'misterios_sound',
        'misterios_top_scores',
        'misterios_pets'
      ].forEach(k => { try { localStorage.removeItem(k); } catch(e){} });
      
      // Очищаем кэш Service Worker, чтобы игра не загрузила старый сейв
      if ('caches' in window) {
        caches.keys().then(names => {
          for (let name of names) caches.delete(name);
        });
      }

      // Принудительная перезагрузка с обходом кэша
      window.location.href = window.location.href.split('?')[0] + '?reset=' + Date.now();
    });
  }

  // === 2. Хэптика ===
  document.addEventListener('click', (e) => {
    if (e.target.closest('.cell') && navigator.vibrate) navigator.vibrate(8);
  }, { passive: true });

  // === 3. Фикс белой полосы ===
  let wasHidden = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { wasHidden = true; }
    else if (wasHidden) {
      wasHidden = false;
      document.documentElement.style.backgroundColor = '#0a0f16';
    }
  });

  window.addEventListener('resize', () => {
    document.documentElement.style.backgroundColor = '#0a0f16';
  });

  // === 4. Сохранение перед выходом ===
  window.addEventListener('beforeunload', () => {
    const s = window.__mbState;
    if (s) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch(e){} }
  });

  // === 5. PWA — регистрация Service Worker ===
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // === 6. PWA — кнопка установки ===
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btn = $('installPwaBtn');
    if (btn) btn.style.display = 'block';
  });

  function bindInstallPwa() {
    const btn = $('installPwaBtn');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      if (!deferredPrompt) {
        showToastLocal('📲 Установка недоступна. Открой через HTTPS или добавь вручную в меню браузера.', 'error');
        return;
      }
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      btn.style.display = 'none';
    });
  }

  // === 7. Экспорт / Импорт сейва (ИСПРАВЛЕНО) ===
  function bindSaveExport() {
    const exp = $('exportSaveBtn');
    const imp = $('importSaveBtn');
    const ta = $('saveTextarea');

    if (exp) exp.addEventListener('click', () => {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) { showToastLocal('Нет сейва для экспорта', 'error'); return; }
      
      let b64 = '';
      try {
        // Безопасное кодирование (поддержка кириллицы)
        b64 = btoa(encodeURIComponent(raw));
      } catch(e) { showToastLocal('Ошибка кодирования', 'error'); return; }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(b64).then(() => {
          showToastLocal('✅ Сейв скопирован в буфер!', 'success');
        }).catch(() => {
          if (ta) { ta.style.display = 'block'; ta.value = b64; ta.select(); }
          showToastLocal('Сейв показан в поле ниже', 'info');
        });
      } else {
        if (ta) { ta.style.display = 'block'; ta.value = b64; ta.select(); }
        showToastLocal('Сейв показан в поле ниже', 'info');
      }
    });

    if (imp) imp.addEventListener('click', () => {
      if (!ta) return;
      if (ta.style.display === 'none' || !ta.value.trim()) {
        ta.style.display = 'block';
        ta.focus();
        showToastLocal('Вставь строку сейва в поле ниже и нажми «Импорт» ещё раз', 'info');
        return;
      }
      try {
        // Безопасное декодирование
        const json = decodeURIComponent(atob(ta.value.trim()));
        JSON.parse(json); // проверка на валидность
        localStorage.setItem(STORAGE_KEY, json);
        showToastLocal('✅ Сейв импортирован! Перезагружаем...', 'success');
        setTimeout(() => {
          window.location.href = window.location.href.split('?')[0];
        }, 800);
      } catch (e) {
        showToastLocal('❌ Неверный формат сейва', 'error');
      }
    });
  }

  // === 8. Push-уведомления ===
  async function requestPushPermission() {
    if (!('Notification' in window)) {
      showToastLocal('❌ Уведомления не поддерживаются', 'error');
      return;
    }
    if (!('serviceWorker' in navigator)) {
      showToastLocal('❌ Service Worker не поддерживается', 'error');
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      try {
        const reg = await navigator.serviceWorker.ready;
        reg.showNotification('Misterios Block', {
          body: '🐾 Не забудь покормить питомца и забрать бонус!',
          icon: 'icons/icon-192.png',
          badge: 'icons/icon-192.png',
          vibrate: [100, 50, 100]
        });
        showToastLocal('🔔 Уведомления включены', 'success');
      } catch (e) {
        showToastLocal('❌ Не удалось отправить уведомление', 'error');
      }
    } else if (perm === 'denied') {
      showToastLocal('❌ Уведомления запрещены в настройках браузера', 'error');
    } else {
      showToastLocal('Уведомления не разрешены', 'info');
    }
  }

  function bindPush() {
    const btn = $('enablePushBtn');
    if (!btn) return;
    btn.addEventListener('click', requestPushPermission);
  }

  // === 9. Локальный тост ===
  function showToastLocal(msg, type) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    if (type === 'success') t.style.borderColor = '#5a7a66';
    if (type === 'error') t.style.borderColor = '#ff4d4d';
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('visible'));
    setTimeout(() => {
      t.classList.remove('visible');
      setTimeout(() => t.remove(), 300);
    }, 2500);
  }

  // === INIT ===
  function init() {
    // Анимацию загрузки убрали, так как она уже есть в script.js
    bindReset();
    bindInstallPwa();
    bindSaveExport();
    bindPush();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 200));
  } else {
    setTimeout(init, 200);
  }
})();