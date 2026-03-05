// ============================================
//  StudyBuddy AI — API Handler
//  js/api.js
//
//  Handles all calls to Hugging Face
//  Inference API using CONFIG from config.js
// ============================================

async function runMode() {
  const input = document.getElementById('userInput').value.trim();
  if (!input) { showError('Please enter a topic or some notes first.'); return; }

  hideError();
  const m    = MODES[currentMode];
  const btn  = document.getElementById('runBtn');
  btn.disabled = true;

  // Show loading spinner
  const outputCard = document.getElementById('outputCard');
  const outputBody = document.getElementById('outputBody');
  document.getElementById('outputIcon').textContent  = m.outIcon;
  document.getElementById('outputTitle').textContent = m.outTitle;
  outputCard.style.display = 'block';
  outputBody.innerHTML = `<div class="output-box loading"><div class="spinner"></div></div>`;
  outputCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  try {
    const prompt   = m.prompt(input);
    const endpoint = CONFIG.API_URL + CONFIG.MODEL;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CONFIG.API_KEY}`,
        'Content-Type':  'application/json',
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_new_tokens:  CONFIG.MAX_NEW_TOKENS,
          temperature:     CONFIG.TEMPERATURE,
          return_full_text: false,
          do_sample:       true,
        }
      })
    });

    if (!response.ok) {
      const err = await response.json();
      if (response.status === 503) {
        showError('Model is loading (cold start). Please wait 20 seconds and try again.');
      } else if (response.status === 401) {
        showError('Invalid API token. Update CONFIG.API_KEY in js/config.js');
      } else {
        showError('API Error: ' + (err.error || response.statusText));
      }
      outputCard.style.display = 'none';
      btn.disabled = false;
      return;
    }

    const data = await response.json();
    let text = '';
    if (Array.isArray(data) && data[0]?.generated_text) {
      text = data[0].generated_text;
    } else if (data.generated_text) {
      text = data.generated_text;
    } else {
      text = JSON.stringify(data);
    }

    renderOutput(currentMode, text, outputBody);

  } catch (e) {
    showError('Network error: ' + e.message + '. Check your internet connection.');
    outputCard.style.display = 'none';
  }

  btn.disabled = false;
}
