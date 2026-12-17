// Neighbourly events app
// v0.3 - last updated by contractor

var NEWSLETTER_API_KEY = 'DEMO-KEY-not-real-123';

var events = [];
var rsvps = [];

function loadEvents() {
    fetch('data/events.json')
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            events = data;
            sortEvents();
            renderEvents(events);
            fillEventSelect();
            console.log('events', events);
        });
}

function sortEvents() {
    events.sort(function (a, b) {
        if (a.date > b.date) return 1;
        return -1;
    });
}

function renderEvents(list) {
    var container = document.getElementById('events');
    container.innerHTML = '';
    container.addEventListener('click', e => {
        if (e.target.classList.contains('rsvp-btn')) {
            const eventId = e.target.dataset.eventId;
            if (eventId) {
                goToRsvp(eventId);
            }
        }
    });
    if (!list.length) {
        const p = document.createElement('p');
        p.textContent = "Events not found";
        container.appendChild(p);
    }
    for (var i = 0; i < list.length; i++) {
        var ev = list[i];
        var status;
        if (ev.spotsLeft === 0) {
            status = 'Full';
        } else {
            status = ev.spotsLeft + ' spots left';
        }
        container.innerHTML += `
      <div class="card">
        <h3>${ev.title}</h3>
        <div class="event-meta">${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
        <p class="event-desc">${ev.description}</p>
        <div class="spots">${status}</div>
        <a class="rsvp-btn" href="#rsvp" data-event-id="${ev.id}">RSVP</a>
      </div>
    `;
    }
}

function fillEventSelect() {
    var select = document.getElementById('event-select');
    for (var i = 0; i < events.length; i++) {
        select.innerHTML += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
    }
}

function goToRsvp(id) {
    document.getElementById('event-select').value = id;
}

// search
document.getElementById('search').addEventListener('input', function () {
    var term = document.getElementById('search').value;
    var results = [];
    for (var i = 0; i < events.length; i++) {
        if (events[i].title.toLowerCase().includes(term.toLowerCase())) {
            results.push(events[i]);
        }
    }
    renderEvents(results);
});

// category filter
document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', function (e) {
        const button = e.target.closest('.filter-btn');
        if(!button) {
            return;
        }
        const category = button.dataset.category;
        if (category == 'all') {
            renderEvents(events);
            return;
        }
        const results = [];
        for (let i = 0; i < events.length; i++) {
            if (events[i].category == category) {
                results.push(events[i]);
            }
        }
        renderEvents(results);
    });
})

// weather for the centre (Toronto)
function loadWeather() {
    fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m'
    ).then(function (response) {
        return response.json();
    })
    .then(data => document.getElementById('weather').textContent =
        'Today at the centre: ' + data.current.temperature_2m + '\u00B0C'
    )
    .catch(error => {
        document.getElementById('weather').textContent = "Failed to read weather"
        console.log(error);
    });
}

// RSVP form
document.getElementById('rsvp-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var eventId = document.getElementById('event-select').value;
    let isValid = true;
    if (name == '') {
        alert('Please enter your name');
        isValid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter valid email');
        isValid = false;
    }
    if (!isValid) return;
    var ev;
    for (var i = 0; i < events.length; i++) {
        if (events[i].id == eventId) ev = events[i];
    }

    rsvps.push({ name: name, email: email, event: ev.title });
    const rsvpString = JSON.stringify(rsvps)
    localStorage.setItem('rsvps', rsvpString);
    document.getElementById('success').textContent = 'Thanks ' + name + ', see you there!';
    renderRecent();
    const recentSelect = document.querySelector('#recent-select');
    if (recentSelect) {
        recentSelect.remove();
        createRsvpFilters();
    }
});

function renderRecent(selectedEvent='all') {
    rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
    var list = document.getElementById('recent-list');
    list.innerHTML = '';
    for (var i = 0; i < rsvps.length; i++) {
        if (selectedEvent.toLowerCase() === 'all' || selectedEvent.toLowerCase() === rsvps[i].event.toLowerCase()) {
            list.innerHTML += '<li>' + rsvps[i].name + ' is going to ' + rsvps[i].event + '</li>';
        }
    }
}

function createRsvpFilters() {
    const events = new Set();
    if (rsvps.length) {
        rsvps.forEach(rsvp => events.add(rsvp.event));
        if (events.size) {
            const select = document.createElement('select');
            select.id = "recent-select";
            const allRsvpOption = document.createElement('option');
            allRsvpOption.textContent = 'All';
            allRsvpOption.value = 'all';
            select.appendChild(allRsvpOption);
            events.forEach(event => {
                const option = document.createElement('option');
                option.textContent = event;
                option.value = event;
                select.appendChild(option);
            });
            const label = document.createElement('label');
            label.textContent = "Filter RSVPs by event";
            label.htmlFor = "recent-select";
            const recent = document.querySelector('#recent');
            const title = recent.querySelector('h4');
            title.after(label);
            label.after(select);
            select.addEventListener('change', e => renderRecent(e.target.value));
        }
    }
}

function init() {
    loadEvents();
    loadWeather();
    renderRecent();
    createRsvpFilters();
}

init();
