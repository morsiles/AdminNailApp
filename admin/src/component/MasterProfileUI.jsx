import React, { useState, useMemo } from "react";

export default function MasterProfileUI() {
  const [step, setStep] = useState("welcome");

  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    experienceYears: "",
    services: {},
    prices: {},
    photo: null,
    certificate: null,
    prepayment: false,
    prepaymentPercent: 0,
  });

  const [clients, setClients] = useState([
    { id: 1, name: "Анна", phone: "+7 912 345-67-89", services: ["маникюр/покрытие"], visits: 3, discount: 0, blocked: false },
    { id: 2, name: "Марина", phone: "+7 999 123-45-67", services: ["брови/коррекция"], visits: 1, discount: 0, blocked: false },
  ]);

  const [reviews, setReviews] = useState([
    { id: 1, author: "Елена", stars: 5, text: "Отлично! Очень аккуратно и быстро.", date: "2025-11-01" },
    { id: 2, author: "Мария", stars: 4, text: "Все понравилось, но хотелось бы больше цветов лаков.", date: "2025-10-28" }
  ]);

  const servicesCatalog = useMemo(() => ({
    "маникюр": ["аппаратный", "комбинированный", "покрытие", "наращивание"],
    "брови": ["коррекция", "ламинирование"],
    "ресницы": ["окрашивание", "ламинирование"],
  }), []);

  const settingsCatalog = useMemo(() => ({
    "маникюр": ["укрепление гелем", "архитектура ногтей"],
    "брови": ["окрашивание", "уход"],
    "ресницы": ["окрашивание", "ламинирование"],
  }), []);

  const [calendarData, setCalendarData] = useState({
    "2025-11-04": ["archived","cancelled"],
    "2025-11-05": ["archived"],
    "2025-11-06": ["active"],
    "2025-11-07": ["cancelled"],
  });

  const [appointments, setAppointments] = useState({
    "2025-11-04": [
      { id: 10, client: "Александра", services: ["маникюр/покрытие"], time: "09:00", status: "archived" },
      { id: 11, client: "Юлия", services: ["брови/коррекция"], time: "14:00", status: "cancelled" },
    ],
    "2025-11-05": [ { id: 1, client: "Мария", services: ["маникюр/аппаратный"], time: "10:00", status: "archived" } ],
    "2025-11-06": [ { id: 2, client: "Анна", services: ["маникюр/покрытие"], time: "11:00", status: "active" } ],
    "2025-11-07": [ { id: 3, client: "Ольга", services: ["брови/коррекция"], time: "15:00", status: "cancelled" } ],
  });

  const goNext = to => setStep(to);
  const goPrev = to => setStep(to);

  const toggleService = (cat, sub) => {
    setProfile(prev => {
      const next = { ...prev, services: { ...(prev.services || {}) } };
      if (!next.services[cat]) next.services[cat] = {};
      next.services[cat][sub] = !next.services[cat][sub];
      return next;
    });
  };

  const selectedServicesList = useMemo(() => {
    const list = [];
    Object.keys(profile.services || {}).forEach(cat => {
      Object.keys(profile.services[cat] || {}).forEach(sub => {
        if (profile.services[cat][sub]) list.push(`${cat}/${sub}`);
      });
    });
    return list;
  }, [profile.services]);

  const setPriceFor = (key, value) => {
  const normalized = value.replace(/[^0-9]/g, '');
  setProfile(prev => {
    const newProfile = { ...prev };
    newProfile.prices = { ...prev.prices, [key]: normalized };
    return newProfile;
  });
};

  const Container = ({ children }) => (
    <div className="min-h-screen bg-[#e8f0fc] p-4 sm:p-6">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-md p-4 sm:p-6">
        {children}
      </div>
    </div>
  );

  const months = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
  const weekdays = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
  const [calYear, setCalYear] = useState(2025);
  const [calMonth, setCalMonth] = useState(10);
  const formatDateKey = (y,m,d) => `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  const statusColor = s => s === 'archived' ? '#858585' : s === 'active' ? '#85b3f7' : s === 'cancelled' ? '#fecaca' : 'transparent';
  const buildBackground = statuses => {
    if (!statuses || statuses.length===0) return 'transparent';
    if (statuses.length===1) return statusColor(statuses[0]);
    return `linear-gradient(135deg, ${statuses.map(s=>statusColor(s)).join(',')})`;
  };
  const pickOneAppointment = list => {
    if (!list || list.length===0) return null;
    return list.find(a=>a.status==='active') || list.find(a=>a.status==='archived') || list[0];
  };

  // ---------- Steps ----------

  function WelcomeStep() {
    return (
      <Container>
        <h2 className="text-2xl font-semibold mb-2">Добро пожаловать</h2>
        <p className="text-sm text-gray-600 mb-6">Давайте настроим профиль мастера.</p>
        <button onClick={() => goNext('setupProfile')} className="w-full py-3 rounded-xl bg-[#accbfa] hover:bg-[#85b3f7] text-white font-medium">Начать настройку</button>
      </Container>
    );
  }

  function SetupProfileStep() {
    return (
      <Container>
        <h2 className="text-xl font-semibold mb-2">Регистрация мастера</h2>
        <div className="space-y-3">
          <label className="block relative">
            <div className="text-base text-black">Имя</div>
            <input
              value={profile.name}
              onChange={e =>
                setProfile(prev => {
                  const newProfile = { ...prev };
                  newProfile.name = e.target.value;
                  return newProfile;
    })
  }
  className="mt-1 p-2 border rounded-lg w-full bg-[#e8f0fc] text-base"
  placeholder="Иванова А."
/>

            <button aria-label="edit name" onClick={() => {}} className="absolute right-2 top-7 text-sm">✏️</button>
          </label>

          <label className="block relative">
            <div className="text-base text-black">Телефон</div>
            <input
               value={profile.phone}
                onChange={e =>
                setProfile(prev => {
                 const newProfile = { ...prev };
              newProfile.phone = e.target.value;
             return newProfile;
    })
  }
  className="mt-1 p-2 border rounded-lg w-full bg-[#e8f0fc] text-base"
  placeholder="+7 9xx xxx-xx-xx"
/>

            <button aria-label="edit phone" onClick={() => {}} className="absolute right-2 top-7 text-sm">✏️</button>
          </label>

          <label className="block relative">
            <div className="text-sm text-gray-700">Опыт работы (лет)</div>
            <input
              value={profile.experienceYears}
              onChange={e => setProfile(p => ({ ...p, experienceYears: e.target.value }))}
              className="mt-1 p-2 border rounded-lg w-full bg-[#e8f0fc]"
              placeholder="3" />
            <button aria-label="edit experience" onClick={() => {}} className="absolute right-2 top-7 text-sm">✏️</button>
          </label>

          <div>
            <div className="text-sm text-gray-700 mb-2">Предоставляемые услуги</div>
            {Object.entries(servicesCatalog).map(([cat, subs]) => (
              <div key={cat} className="border p-3 rounded-lg mb-2">
                <div className="font-medium">{cat}</div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {subs.map(sub => (
                    <button key={sub} onClick={() => toggleService(cat, sub)} className={`py-2 px-3 text-sm rounded-lg border ${profile.services[cat] && profile.services[cat][sub] ? 'bg-[#accbfa] text-white border-[#85b3f7]' : 'bg-white'}`}>
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-between">
          <button onClick={() => goPrev('welcome')} className="py-3 px-4 rounded-full bg-white border">Назад</button>
          <button onClick={() => goNext('pricing')} className="py-3 px-5 rounded-full bg-[#accbfa] text-white hover:bg-[#85b3f7]">Далее</button>
        </div>
      </Container>
    );
  }

  function PricingStep() {
    return (
      <Container>
        <h2 className="text-xl font-semibold mb-2">Установить цены</h2>
        <p className="text-sm text-gray-600 mb-4">Укажите стоимость выбранных услуг.</p>

        {selectedServicesList.length === 0 && <div className="text-sm text-gray-500">Вы не выбрали услуги. Вернитесь назад и выберите.</div>}

        <div className="space-y-2">
          {selectedServicesList.map(key => (
            <div key={key} className="flex items-center gap-3">
              <div className="flex-1 text-sm">{key}</div>
              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  value={profile.prices[key] || ''}
                  onChange={e => setPriceFor(key, e.target.value)}
                  className="w-36 p-2 border rounded-lg bg-[#e8f0fc] text-sm pr-8"
                  placeholder="0" />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 text-sm">₽</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-between items-center">
          <button onClick={() => goPrev('setupProfile')} className="py-3 px-4 rounded-full bg-white border">Назад</button>
          <button onClick={() => goNext('profile')} className="py-3 px-5 rounded-full bg-[#accbfa] text-white hover:bg-[#85b3f7]">Завершить регистрацию</button>
        </div>
      </Container>
    );
  }

  function ProfileStep() {
    const avgStars = Math.round(reviews.reduce((s, r) => s + r.stars, 0) / Math.max(reviews.length, 1));
    const [showReviewsLocal, setShowReviewsLocal] = useState(false);

    return (
      <Container>
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-[#e8f0fc] rounded-full overflow-hidden flex items-center justify-center relative">
            {profile.photo ? <img src={profile.photo} alt="photo" className="w-full h-full object-cover" /> : <div className="text-sm text-gray-500">Фото</div>}
          </div>
          <div className="flex-1">
            <div className="font-medium text-base">{profile.name || 'Имя не указано'}</div>
            <div className="text-sm text-gray-500">{profile.phone || 'Телефон не указан'}</div>
          </div>
          <div className="text-right text-base font-medium">{Array.from({ length: 5 }).map((_, i) => <span key={i}>{i < avgStars ? '★' : '☆'}</span>)}</div>
        </div>

        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-base text-black">Загрузить фото профиля</div>
            <label className="cursor-pointer text-sm" title="Загрузить фото">
              ✏️
              <input type="file" accept="image/*" className="hidden" onChange={e => {
                const f = e.target.files?.[0]; if (!f) return; const reader = new FileReader(); reader.onload = ev => setProfile(p => ({ ...p, photo: ev.target.result })); reader.readAsDataURL(f);
              }} />
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-base text-black">Сертификат</div>
            <label className="cursor-pointer text-sm" title="Прикрепить сертификат">
              ✏️
              <input type="file" accept="application/pdf,image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (!f) return; setProfile(p => ({ ...p, certificate: f.name })); }} />
            </label>
          </div>

          <div>
            <div className="flex items-center justify-between cursor-pointer" onClick={() => setShowReviewsLocal(s => !s)}>
              <div className="text-base text-black">Отзывы</div>
              <div className={`text-sm transform transition-transform ${showReviewsLocal ? 'rotate-180' : ''}`}>▼</div>
            </div>

            {showReviewsLocal && (
              <div className="space-y-2 border-t pt-2">
                {reviews.map(r => (
                  <div key={r.id} className="text-sm">
                    <div className="font-medium">{r.author} — {Array.from({ length: r.stars }).map(() => '★').join('')}</div>
                    <div className="text-gray-700">{r.text}</div>
                    <div className="text-xs text-gray-400">{r.date}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-black font-medium mb-1">Мои услуги</h3>
            <div className="space-y-1">
              {selectedServicesList.length === 0 && <div className="text-sm text-gray-500">Услуги не выбраны</div>}
              {selectedServicesList.map(s => (
                <div key={s} className="flex justify-between items-center p-2 border rounded-lg">
                  <div>{s}</div>
                  <div className="text-sm">{profile.prices[s] ? `${profile.prices[s]} ₽` : '—'}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 p-3 bg-white border rounded-lg flex justify-center gap-4">
          <button onClick={() => goNext('calendar')} className="py-3 px-4 rounded-full bg-[#accbfa] text-white w-28 hover:bg-[#85b3f7]">Записи</button>
          <button onClick={() => goNext('clients')} className="py-3 px-4 rounded-full bg-[#accbfa] text-white w-28 hover:bg-[#85b3f7]">Клиенты</button>
          <button onClick={() => goNext('settings')} className="py-3 px-4 rounded-full bg-[#accbfa] text-white w-28 hover:bg-[#85b3f7]">Настройки</button>
        </div>
      </Container>
    );
  }

  function CalendarStep() {
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const firstWeekday = new Date(calYear, calMonth, 1).getDay(); // 0 Sun
    const emptyCells = (firstWeekday + 6) % 7; // shift to Monday=0

    const [selectedDay, setSelectedDay] = useState(null);

    return (
      <Container>
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => { if (calMonth===0) { setCalMonth(11); setCalYear(y=>y-1); } else setCalMonth(m=>m-1); }}>◀</button>
          <div className="font-medium">{months[calMonth]} {calYear}</div>
          <button onClick={() => { if (calMonth===11) { setCalMonth(0); setCalYear(y=>y+1); } else setCalMonth(m=>m+1); }}>▶</button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2">
          {weekdays.map(w => <div key={w} className="py-2 text-gray-600">{w}</div>)}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: emptyCells }).map((_,i) => <div key={'e'+i} />)}
          {Array.from({ length: daysInMonth }).map((_,i) => {
            const d = i+1;
            const key = formatDateKey(calYear, calMonth, d);
            const statuses = calendarData[key] || [];
            return (
              <button key={d} onClick={() => setSelectedDay(key)} className="p-3 rounded-lg h-16 flex flex-col items-center justify-center" style={{ background: buildBackground(statuses) }}>
                <div className="text-sm font-medium">{d}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <div className="flex gap-4 text-xs mb-2 flex-wrap">
            <div className="flex items-center gap-1"><div className="w-4 h-4 rounded-full" style={{ background: '#85b3f7' }}></div> Активные</div>
            <div className="flex items-center gap-1"><div className="w-4 h-4 rounded-full" style={{ background: '#858585' }}></div> Архив</div>
            <div className="flex items-center gap-1"><div className="w-4 h-4 rounded-full" style={{ background: '#fecaca' }}></div> Отменённые</div>
          </div>

          <h3 className="font-medium">Записи за день</h3>
          {selectedDay ? (
            (() => {
              const list = appointments[selectedDay] || [];
              const one = pickOneAppointment(list);
              if (!one) return <div className="text-sm text-gray-500">Нет записей</div>;
              return (
                <div>
                  {/* show the selected one as example */}
                  <div className="p-3 border rounded-lg mt-2">
                    <div className="font-medium">{one.time} · {one.client}</div>
                    <div className="text-sm text-gray-600">{one.services.join(', ')} — {one.status}</div>
                  </div>

                  {/* if there are two appointments on the day, show a small note */}
                  {list.length > 1 && <div className="text-sm text-gray-500 mt-2">(Другие записи скрыты в примере)</div>}
                </div>
              );
            })()
          ) : <div className="text-sm text-gray-500">Выберите день</div>}
        </div>

        <div className="mt-6 flex justify-between items-center">
          <button onClick={() => goPrev('profile')} className="py-3 px-4 rounded-full bg-white border">Назад</button>
          {/* Clients button intentionally removed per user's request */}
        </div>
      </Container>
    );
  }

  function ClientsStep() {
    const updateClient = (id, patch) => setClients(prev => prev.map(c => c.id === id ? { ...c, ...patch } : c));
    const addClient = () => setClients(prev => [...prev, { id: Date.now(), name: 'Новый клиент', phone: '', services: [], visits: 0, discount: 0, blocked: false }]);

    return (
      <Container>
        <h2 className="text-xl font-semibold mb-2">Мои клиенты</h2>
        <div className="space-y-3">
          {clients.map(c => (
            <div key={c.id} className="p-3 border rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium">{c.name} {c.blocked && <span className="text-xs text-red-500">(Заблокирован)</span>}</div>
                  <div className="text-sm text-gray-600">{c.phone}</div>
                </div>
                <div className="text-sm text-gray-500">Визитов: {c.visits}</div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <label className="text-sm">
                  Скидка %
                  <input type="number" value={c.discount} onChange={e => updateClient(c.id, { discount: Number(e.target.value) })} className="mt-1 p-2 border rounded-lg w-full bg-[#e8f0fc]" />
                </label>
                <div className="flex items-end">
                  <button onClick={() => updateClient(c.id, { blocked: !c.blocked })} className={`w-full py-2 rounded-lg ${c.blocked ? 'bg-green-100 border' : 'bg-red-100 border-red-300'}`}>
                    {c.blocked ? 'Разблокировать' : 'Заблокировать'}
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between">
            <div>
              <button onClick={addClient} className="py-3 px-4 rounded-full bg-white border">Добавить клиента</button>
            </div>
            <div>
              {/* Назад button moved to the right */}
              <button onClick={() => goNext('profile')} className="py-3 px-4 rounded-full bg-[#accbfa] text-white">Назад</button>
            </div>
          </div>
        </div>
      </Container>
    );
  }

  function SettingsStep() {
    const [prepayment, setPrepayment] = useState(false);
    const [percent, setPercent] = useState(0);
    const [openCategory, setOpenCategory] = useState(null);
    const [selectedSettingService, setSelectedSettingService] = useState(null);

    const addServiceToProfile = () => {
      if (!selectedSettingService) return alert('Выберите подуслугу и введите цену');
      const [cat, sub] = selectedSettingService.split('/');
      setProfile(p => ({ ...p, services: { ...p.services, [cat]: { ...(p.services[cat]||{}), [sub]: true } }, prices: { ...p.prices, [selectedSettingService]: p.prices[selectedSettingService] || '' } }));
      setSelectedSettingService(null);
      setOpenCategory(null);
    };

    return (
      <Container>
        <h2 className="text-xl font-semibold mb-4">Настройки профиля</h2>
        <div className="space-y-3">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={prepayment} onChange={e => setPrepayment(e.target.checked)} />
            Предоплата
          </label>
          {prepayment && (
            <label className="flex items-center gap-2">
              <span>Процент:</span>
              <input type="number" value={percent} onChange={e => setPercent(Number(e.target.value))} className="w-16 border p-1 rounded bg-[#e8f0fc]" />%
            </label>
          )}

          <div>
            <div className="font-medium mb-1">Добавить предоставляемую услугу</div>
            {Object.entries(settingsCatalog).map(([cat, subs]) => (
              <div key={cat}>
                <button onClick={() => setOpenCategory(openCategory === cat ? null : cat)} className="w-full text-left py-2 px-3 border rounded-lg bg-white mb-2">{cat}</button>
                {openCategory === cat && (
                  <div className="mt-2 space-y-2">
                    {subs.map(sub => (
                      <div key={sub} className="flex items-center gap-2">
                        <input type="radio" name="settingService" id={`${cat}/${sub}`} checked={selectedSettingService === `${cat}/${sub}`} onChange={() => setSelectedSettingService(`${cat}/${sub}`)} />
                        <label htmlFor={`${cat}/${sub}`} className="flex-1">{sub}</label>
                        <input type="number" placeholder="Цена" value={profile.prices[`${cat}/${sub}`] || ''} onChange={e => setPriceFor(`${cat}/${sub}`, e.target.value)} className="w-28 p-2 border rounded-lg bg-[#e8f0fc]" />
                        <div className="text-sm">₽</div>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <button onClick={addServiceToProfile} className="py-2 px-3 rounded-lg bg-[#accbfa] text-white">Добавить</button>
                      <button onClick={() => setOpenCategory(null)} className="py-2 px-3 rounded-lg border">Отмена</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div>
            <div className="text-sm text-gray-700 mb-2">Прикрепить сертификат</div>
            <input type="file" accept="application/pdf,image/*" onChange={e => { const f = e.target.files?.[0]; if (!f) return; setProfile(p => ({ ...p, certificate: f.name })); }} />
            {profile.certificate && <div className="text-sm text-gray-500">{profile.certificate}</div>}
          </div>
        </div>

        <div className="mt-6 flex justify-between items-center">
          <button onClick={() => goPrev('profile')} className="py-3 px-4 rounded-full bg-white border">Назад</button>
          <button onClick={() => goNext('profile')} className="py-3 px-4 rounded-full bg-[#accbfa] text-white hover:bg-[#85b3f7]">Сохранить</button>
        </div>
      </Container>
    );
  }

    return (
    <div>
      {step === 'welcome' && <WelcomeStep />}
      {step === 'setupProfile' && <SetupProfileStep />}
      {step === 'pricing' && <PricingStep />}
      {step === 'profile' && <ProfileStep />}
      {step === 'calendar' && <CalendarStep />}
      {step === 'clients' && <ClientsStep />}
      {step === 'settings' && <SettingsStep />}
    </div>
  );
}

