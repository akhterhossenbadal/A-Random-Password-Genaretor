  const lengthSlider = document.getElementById('length');
    const lengthValue = document.getElementById('lengthValue');
    const passwordField = document.getElementById('password');
    const generateBtn = document.getElementById('generateBtn');
    const copyBtn = document.getElementById('copyBtn');
    const copiedMsg = document.getElementById('copiedMsg');

    const uppercaseBox = document.getElementById('uppercase');
    const lowercaseBox = document.getElementById('lowercase');
    const numbersBox = document.getElementById('numbers');
    const symbolsBox = document.getElementById('symbols');

    const chars = {
      uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      lowercase: 'abcdefghijklmnopqrstuvwxyz',
      numbers: '0123456789',
      symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
    };

    lengthSlider.addEventListener('input', () => {
      lengthValue.textContent = lengthSlider.value;
    });

    function generatePassword() {
      let charPool = '';
      if (uppercaseBox.checked) charPool += chars.uppercase;
      if (lowercaseBox.checked) charPool += chars.lowercase;
      if (numbersBox.checked) charPool += chars.numbers;
      if (symbolsBox.checked) charPool += chars.symbols;

      if (charPool === '') {
        passwordField.value = 'Select an option!';
        return;
      }

      const length = parseInt(lengthSlider.value);
      let password = '';
      const randomValues = new Uint32Array(length);
      crypto.getRandomValues(randomValues);

      for (let i = 0; i < length; i++) {
        password += charPool[randomValues[i] % charPool.length];
      }

      passwordField.value = password;
      copiedMsg.textContent = '';
    }

    copyBtn.addEventListener('click', () => {
      if (!passwordField.value || passwordField.value === 'Click Generate' || passwordField.value === 'Select an option!') return;
      navigator.clipboard.writeText(passwordField.value).then(() => {
        copiedMsg.textContent = 'Copied to clipboard!';
        setTimeout(() => copiedMsg.textContent = '', 1500);
      });
    });

    generateBtn.addEventListener('click', generatePassword);

    // Generate one on load
    generatePassword();