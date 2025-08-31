let is24Hour = true;

const toggle = document.getElementById('toggleMode');
toggle.addEventListener('change', () => {
    is24Hour = !toggle.checked; // Checked = 12-hour mode
    updateTime();
});

function updateTime() {
    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    let period = '';

    if (!is24Hour) {
        period = hours >= 12 ? ' PM' : ' AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
    }

    const strHours = hours < 10 ? '0' + hours : hours;
    const strMinutes = minutes < 10 ? '0' + minutes : minutes;
    const strSeconds = seconds < 10 ? '0' + seconds : seconds;

    document.getElementById('time').textContent = `${strHours}:${strMinutes}:${strSeconds}${period}`;

    const day = now.getDate() < 10 ? '0' + now.getDate() : now.getDate();
    const month = (now.getMonth() + 1) < 10 ? '0' + (now.getMonth() + 1) : (now.getMonth() + 1);
    const year = now.getFullYear();
    document.getElementById('date').textContent = `${day}/${month}/${year}`;

    const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    document.getElementById('week').textContent = weekDays[now.getDay()];
}

setInterval(updateTime, 1000);
updateTime();
