
    var clock = document.querySelector('#clock');
    var lastShakenHour = null;

    function tick() {

        var now = new Date();        
        var h = now.getHours();       
        var m = now.getMinutes();     
        var s = now.getSeconds();     

        
        var hh = String(h).padStart(2, '0');
        var mm = String(m).padStart(2, '0');
        var ss = String(s).padStart(2, '0');

        clock.textContent = hh + ':' + mm + ':' + ss;

        if (m === 0 && s === 0 && lastShakenHour !== h) {
        lastShakenHour = h;
        clock.classList.add('shake');

        setTimeout(function() {
            clock.classList.remove('shake');
        }, 500);
        }

        if (h < 6 ) {
            document.body.style.backgroundImage = "url('night1.jpg')";
            document.body.style.color = 'white';
            document.body.style.backgroundRepeat = 'no-repeat';
            document.body.style.backgroundSize = "cover";
            document.body.style.backgroundPosition = "center center";
        } else if (h < 11 ) {
            document.body.style.backgroundImage = "url('sunrise1.jpg')";
            document.body.style.color = 'orange';
            document.body.style.backgroundRepeat = 'no-repeat';
            document.body.style.backgroundSize = "cover";
            document.body.style.backgroundPosition = "center center";
        } else if (h < 16) {
            document.body.style.backgroundImage= "url('day1.jpg')";
            document.body.style.color = 'yellow';
            document.body.style.backgroundRepeat = 'no-repeat';
            document.body.style.backgroundSize = "cover";
            document.body.style.backgroundPosition = "center center";
        } 
        else if (h < 16.5) {
            document.body.style.backgroundImage= "url('sunset1.jpg')";
            document.body.style.color = 'red';
            document.body.style.backgroundRepeat = 'no-repeat';
            document.body.style.backgroundSize = "cover";
            document.body.style.backgroundPosition = "center center";
        } else {
            document.body.style.backgroundImage = "url('night1.jpg')";
            document.body.style.color = 'white';
            document.body.style.margin = '0';
            document.body.style.backgroundRepeat = 'no-repeat';
            document.body.style.backgroundSize = "cover";
            document.body.style.backgroundPosition = "center center";
        }
    }

        tick();
        setInterval(tick, 1000);
