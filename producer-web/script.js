const beats = [
    { name: "Nightmare", style: "Dark Trap", bpm: 140, key: "Am", sold: false, file: "beats/nightmare.mp3" },
    { name: "Istanbul City", style: "Boom Bap", bpm: 90, key: "Cm", sold: true, file: "beats/istanbul.mp3" },
    // Yeni beatleri buraya aynı formatta ekle
];

const beatList = document.getElementById('beat-list');

beats.forEach(beat => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td class="${beat.sold ? 'sold' : ''}">${beat.name}</td>
        <td>${beat.style}</td>
        <td>${beat.bpm}</td>
        <td>${beat.key}</td>
        <td><span class="${beat.sold ? 'sold' : 'available'}">${beat.sold ? 'SATILDI' : 'MÜSAİT'}</span></td>
        <td>${beat.sold ? '-' : `<audio controls src="${beat.file}"></audio>`}</td>
    `;
    beatList.appendChild(row);
});