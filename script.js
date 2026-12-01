// Coast Watchers Scoring App
// Integer-only user input validation, row multiplier calculations, Japanese & Allied totals, Final Net VP, and Victory determination.

document.addEventListener('DOMContentLoaded', () => {
  const calcRows = document.querySelectorAll('.row-calc');
  const jpInputs = document.querySelectorAll('.jp-vp');
  const alInputs = document.querySelectorAll('.al-vp');
  const userIntInputs = document.querySelectorAll('.user-int-input');
  const allCheckboxes = document.querySelectorAll('input[type="checkbox"]');

  const situationSelect = document.getElementById('situation');
  const endingTurnSelect = document.getElementById('ending-turn');
  const debriefNotes = document.getElementById('debrief-notes');
  const resetBtn = document.getElementById('reset-btn');

  const jpTotalBox = document.getElementById('jp-total');
  const alTotalBox = document.getElementById('al-total');
  const netVpBox = document.getElementById('net-vp');
  const jpVictoryCheck = document.getElementById('jp-victory');
  const alVictoryCheck = document.getElementById('al-victory');

  // Prevent mouse wheel scrolling from changing values on all number inputs
  const allNumberInputs = document.querySelectorAll('input[type="number"]');
  allNumberInputs.forEach(input => {
    input.addEventListener('wheel', (e) => {
      e.preventDefault();
    }, { passive: false });
  });

  const cleanFloat = (num) => Math.round((num + Number.EPSILON) * 100) / 100;

  // Enforce non-negative integer values on all user-editable numeric fields
  const sanitizeIntInput = (input) => {
    const cleaned = input.value.replace(/[^0-9]/g, '');
    if (input.value !== cleaned) {
      input.value = cleaned;
    }
  };

  userIntInputs.forEach((input) => {
    input.addEventListener('keydown', (e) => {
      if (['-', '+', '.', 'e', 'E'].includes(e.key)) {
        e.preventDefault();
      }
    });

    input.addEventListener('input', () => {
      sanitizeIntInput(input);
    });
  });

  const updateTotals = () => {
    let jpSum = 0;
    let jpHasEntry = false;

    jpInputs.forEach((input) => {
      const raw = input.value.trim();
      if (raw !== '') {
        const val = parseFloat(raw);
        if (!isNaN(val)) {
          jpSum += Math.abs(val);
          jpHasEntry = true;
        }
      }
    });

    let alSum = 0;
    let alHasEntry = false;

    alInputs.forEach((input) => {
      const raw = input.value.trim();
      if (raw !== '') {
        const val = parseFloat(raw);
        if (!isNaN(val)) {
          alSum -= Math.abs(val);
          alHasEntry = true;
        }
      }
    });

    jpSum = cleanFloat(jpSum);
    alSum = cleanFloat(alSum);

    jpTotalBox.value = jpHasEntry ? `+${jpSum}` : '';
    alTotalBox.value = alHasEntry ? (Object.is(alSum, -0) ? 0 : alSum) : '';

    if (jpHasEntry || alHasEntry) {
      const netVp = cleanFloat(jpSum + alSum);
      const normalizedNet = Object.is(netVp, -0) ? 0 : netVp;
      netVpBox.value = netVp > 0 ? `+${normalizedNet}` : normalizedNet;

      jpVictoryCheck.checked = netVp > 0;
      alVictoryCheck.checked = netVp < 0;
    } else {
      netVpBox.value = '';
      jpVictoryCheck.checked = false;
      alVictoryCheck.checked = false;
    }
  };

  // Row multiplier listeners (Warning, Taken, Network)
  calcRows.forEach((row) => {
    const countInput = row.querySelector('.mult-line');
    const vpOutput = row.querySelector('.calc-output');

    if (!countInput || !vpOutput) return;

    const multiplier = parseFloat(countInput.dataset.mult);

    const updateRowVP = () => {
      sanitizeIntInput(countInput);
      const rawValue = countInput.value.trim();

      if (rawValue === '') {
        vpOutput.value = '';
      } else {
        const count = parseInt(rawValue, 10);
        if (isNaN(count)) {
          vpOutput.value = '';
        } else {
          const product = cleanFloat(count * Math.abs(multiplier));
          vpOutput.value = product;
        }
      }

      updateTotals();
    };

    countInput.addEventListener('input', updateRowVP);
  });

  // Direct entry listeners (Japanese & Allied)
  userIntInputs.forEach((input) => {
    if (!input.classList.contains('mult-line')) {
      input.addEventListener('input', updateTotals);
    }
  });

  // Reset Button Functionality
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      situationSelect.value = '';
      endingTurnSelect.value = '';
      debriefNotes.value = '';

      userIntInputs.forEach((input) => {
        input.value = '';
      });

      calcRows.forEach((row) => {
        const vpOutput = row.querySelector('.calc-output');
        if (vpOutput) vpOutput.value = '';
      });

      allCheckboxes.forEach((cb) => {
        if (!cb.disabled) cb.checked = false;
      });

      updateTotals();
    });
  }
});