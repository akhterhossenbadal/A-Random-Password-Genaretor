  const lengthSlider = document.getElementById('lengthSlider');
  const lengthValue = document.getElementById('lengthValue');
  const passwordOutput = document.getElementById('passwordOutput');
  const strengthBar = document.getElementById('strengthBar');
  const strengthLabel = document.getElementById('strengthLabel');
  const copyMsg = document.getElementById('copyMsg');

  const charSets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
  };

  lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
  });

  function generatePassword() {
    const length = parseInt(lengthSlider.value);
    let charPool = '';
    if (document.getElementById('uppercase').checked) charPool += charSets.uppercase;
    if (document.getElementById('lowercase').checked) charPool += charSets.lowercase;
    if (document.getElementById('numbers').checked) charPool += charSets.numbers;
    if (document.getElementById('symbols').checked) charPool += charSets.symbols;

    if (!charPool) {
      passwordOutput.value = '';
      strengthLabel.textContent = 'Select an option';
      strengthBar.style.width = '0%';
      strengthBar.className = 'h-full w-0 rounded-full transition-all duration-300';
      return;
    }

    const randomValues = new Uint32Array(length);
    crypto.getRandomValues(randomValues);

    let password = '';
    for (let i = 0; i < length; i++) {
      password += charPool[randomValues[i] % charPool.length];
    }

    passwordOutput.value = password;
    updateStrength(length, charPool.length);
  }

  function updateStrength(length, poolSize) {
    // Rough entropy estimate: bits = length * log2(poolSize)
    const entropy = length * Math.log2(poolSize || 1);
    let percent, color, label;

    if (entropy < 40) {
      percent = 25; color = 'bg-red-500'; label = 'Weak';
    } else if (entropy < 60) {
      percent = 50; color = 'bg-yellow-500'; label = 'Fair';
    } else if (entropy < 90) {
      percent = 75; color = 'bg-blue-500'; label = 'Strong';
    } else {
      percent = 100; color = 'bg-emerald-500'; label = 'Very Strong';
    }

    strengthBar.style.width = percent + '%';
    strengthBar.className = 'h-full rounded-full transition-all duration-300 ' + color;
    strengthLabel.textContent = label;
  }

  function copyPassword() {
    if (!passwordOutput.value) return;
    navigator.clipboard.writeText(passwordOutput.value).then(() => {
      copyMsg.style.opacity = '1';
      setTimeout(() => { copyMsg.style.opacity = '0'; }, 1500);
    });
  }

  // Generate an initial password on load
  generatePassword();