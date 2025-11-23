document.addEventListener('DOMContentLoaded', function(){
  // mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if(menuToggle && mainNav){
    menuToggle.addEventListener('click', ()=> {
      mainNav.classList.toggle('open');
      if(mainNav.classList.contains('open')){
        mainNav.style.display = 'flex';
      } else {
        mainNav.style.display = '';
      }
    });
  }

  // smooth scrolling for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // set current year in footers
  const y = new Date().getFullYear();
  ['year','year2','year3','year4'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = y;
  });

  // validation helpers
  function isValidEmail(email){
    // basic RFC-like email regex (sufficient for client-side check)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function normalizePhoneForValidation(phone){
    // remove spaces, dashes, parentheses, plus signs
    return phone.replace(/[^\d]/g, '');
  }

  function formatPhoneForDial(digits){
    // returns an international phone string for wa.me / tel links
    // Accept 10-digit local Indian numbers -> add country code 91
    if(digits.length === 10){
      return '91' + digits;
    }
    // Already has country code (e.g. '919072...') 11-14 digits
    if(digits.length >= 11 && digits.length <= 14){
      return digits;
    }
    return null;
  }

  function focusAndAnnounce(el, msg){
    if(el && typeof el.focus === 'function') el.focus();
    if(status) status.textContent = msg;
  }

  // contact form handling with robust validation
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const whatsappBtn = document.getElementById('whatsappBtn');

  // TODO: replace with your Formspree endpoint (see README)
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/your-form-id';

  if(form){
    async function handleFormSubmit(e){
      e.preventDefault();
      status.textContent = '';
      const nameEl = form.querySelector('#name');
      const emailEl = form.querySelector('#email');
      const phoneEl = form.querySelector('#phone');
      const messageEl = form.querySelector('#message');

      const name = (nameEl.value || '').trim();
      const email = (emailEl.value || '').trim();
      const phoneRaw = (phoneEl.value || '').trim();
      const message = (messageEl.value || '').trim();

      // basic validation
      if(!name || name.length < 2){
        focusAndAnnounce(nameEl, 'Please enter your full name (at least 2 characters).');
        return;
      }
      if(!email || !isValidEmail(email)){
        focusAndAnnounce(emailEl, 'Please enter a valid email address.');
        return;
      }
      if(!phoneRaw){
        focusAndAnnounce(phoneEl, 'Please enter your phone number.');
        return;
      }
      const phoneDigits = normalizePhoneForValidation(phoneRaw);
      const phoneForDial = formatPhoneForDial(phoneDigits);
      if(!phoneForDial){
        focusAndAnnounce(phoneEl, 'Please enter a valid phone number (10-digit local number or include country code).');
        return;
      }
      if(!message || message.length < 5){
        focusAndAnnounce(messageEl, 'Please enter a short message (at least 5 characters).');
        return;
      }

      // If Formspree endpoint is not configured, open mail client as fallback
      if(FORMSPREE_ENDPOINT.includes('your-form-id')){
        status.textContent = 'Opening your email client…';
        const subject = encodeURIComponent(`Appointment request from ${name}`);
        const bodyParts = [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: +${phoneForDial}`,
          '',
          'Message:',
          message
        ];
        const body = encodeURIComponent(bodyParts.join('\n'));
        // mailto to mugeshsample@gmail.com
        window.location.href = `mailto:mugeshsample@gmail.com?subject=${subject}&body=${body}`;
        return;
      }

      // real Formspree submission
      try{
        status.textContent = 'Sending…';
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message, phone: `+${phoneForDial}` })
        });
        const data = await res.json();
        if(res.ok){
          status.textContent = 'Thanks! Your message was sent.';
          form.reset();
        } else {
          status.textContent = data?.error || 'There was a problem sending your message.';
        }
      } catch(err){
        console.error('Form submission error', err);
        status.textContent = 'Network error. Please try again later.';
      }
    }

    form.addEventListener('submit', handleFormSubmit);

    // Build WhatsApp message from the form values and validate before opening
    if(whatsappBtn){
      whatsappBtn.addEventListener('click', function(){
        status.textContent = '';
        const name = (form.querySelector('#name').value || '').trim();
        const email = (form.querySelector('#email').value || '').trim();
        const phoneRaw = (form.querySelector('#phone').value || '').trim();
        const message = (form.querySelector('#message').value || '').trim();

        if(!name || name.length < 2){
          focusAndAnnounce(form.querySelector('#name'), 'Please enter your full name before sending to WhatsApp.');
          return;
        }
        if(!email || !isValidEmail(email)){
          focusAndAnnounce(form.querySelector('#email'), 'Please enter a valid email before sending to WhatsApp.');
          return;
        }
        if(!phoneRaw){
          focusAndAnnounce(form.querySelector('#phone'), 'Please enter your phone number before sending to WhatsApp.');
          return;
        }
        const phoneDigits = normalizePhoneForValidation(phoneRaw);
        const phoneForDial = formatPhoneForDial(phoneDigits);
        if(!phoneForDial){
          focusAndAnnounce(form.querySelector('#phone'), 'Please enter a valid phone number before sending to WhatsApp.');
          return;
        }
        if(!message || message.length < 5){
          focusAndAnnounce(form.querySelector('#message'), 'Please add a short message before sending to WhatsApp.');
          return;
        }

        const waNumber = '91' + phoneForDial.replace(/^91/, ''); // send to clinic number (we use clinic's number below)
        // Clinic's WhatsApp number (Dr. R. Sree Vinitha): 918072888085
        const clinicNumber = '918072888085';
        const msgParts = [
          `Hello Dr. R. Sree Vinitha — I would like to book an appointment.`,
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: +${phoneForDial}`,
          '',
          `Message: ${message}`
        ];
        const waText = encodeURIComponent(msgParts.join('\n'));
        const waUrl = `https://wa.me/${clinicNumber}?text=${waText}`;
        window.open(waUrl, '_blank', 'noopener');
      });
    }
  }
});
