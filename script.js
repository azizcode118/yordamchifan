let joriyFan = 'matematika';

function fanTanlash(fanNomi, bosilganTugma) {
    joriyFan = fanNomi;

    const bolimlar = document.querySelectorAll('.fan-bolimi');
    bolimlar.forEach(bolim => {
        bolim.classList.remove('active');
        bolim.style.display = '';
    });

    const kartalar = document.querySelectorAll('.karta');
    kartalar.forEach(karta => {
        karta.style.display = '';
    });

    const tugmalar = document.querySelectorAll('.tab-btn');
    tugmalar.forEach(tugma => tugma.classList.remove('active'));

    document.getElementById(fanNomi).classList.add('active');
    bosilganTugma.classList.add('active');
}

function batafsilOch(kartaElementi) {
    kartaElementi.classList.toggle('ochiq');
}

function qidirish() {
    const input = document.getElementById('qidiruv-input');
    const sorov = input.value.trim().toLowerCase();
    const tozalashBtn = document.getElementById('tozalash-btn');
    const holatQutisi = document.getElementById('qidiruv-holati');
    const menyu = document.getElementById('fanlar-menyusi');
    const bolimlar = document.querySelectorAll('.fan-bolimi');

    if (sorov === '') {
        tozalashBtn.style.display = 'none';
        holatQutisi.style.display = 'none';
        menyu.style.display = 'flex';

        bolimlar.forEach(bolim => {
            bolim.style.display = '';
            bolim.classList.toggle('active', bolim.id === joriyFan);
            bolim.querySelectorAll('.karta').forEach(k => k.style.display = '');
        });
        return;
    }

    tozalashBtn.style.display = 'flex';
    menyu.style.display = 'none';

    let jamiTopilgan = 0;

    bolimlar.forEach(bolim => {
        const kartalar = bolim.querySelectorAll('.karta');
        let bolimdaTopilgan = 0;

        kartalar.forEach(karta => {
            const matn = karta.innerText.toLowerCase();
            if (matn.includes(sorov)) {
                karta.style.display = '';
                bolimdaTopilgan++;
                jamiTopilgan++;
            } else {
                karta.style.display = 'none';
            }
        });

        bolim.style.display = bolimdaTopilgan > 0 ? 'block' : 'none';
    });

    holatQutisi.style.display = 'block';
    if (jamiTopilgan > 0) {
        holatQutisi.textContent = `"${input.value.trim()}" bo'yicha ${jamiTopilgan} ta natija topildi:`;
    } else {
        holatQutisi.textContent = `"${input.value.trim()}" bo'yicha hech narsa topilmadi. Boshqa so'z yozib ko'ring.`;
    }
}

function qidiruvniTozalash() {
    const input = document.getElementById('qidiruv-input');
    input.value = '';
    qidirish();
    input.focus();
}
