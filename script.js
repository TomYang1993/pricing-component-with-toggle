document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('pricing-toggle');
  const monthlyPrices = document.querySelectorAll('.price.monthly');
  const annuallyPrices = document.querySelectorAll('.price.annually');

  toggle.addEventListener('change', () => {
    if (toggle.checked) {
      // Monthly view
      monthlyPrices.forEach(price => price.classList.remove('hidden'));
      annuallyPrices.forEach(price => price.classList.add('hidden'));
    } else {
      // Annually view
      monthlyPrices.forEach(price => price.classList.add('hidden'));
      annuallyPrices.forEach(price => price.classList.remove('hidden'));
    }
  });
  
  // Initialize state (Unchecked = Annually in my HTML logic? Wait.)
  // HTML has Annually on Left, Monthly on Right.
  // Toggle Left (Unchecked) -> Annually.
  // Toggle Right (Checked) -> Monthly.
  // My HTML has .price.monthly visible by default? No, I should check.
  // In HTML: <div class="price monthly">&dollar;19.99</div>
  // <div class="price annually hidden">&dollar;199.99</div>
  // So default HTML shows Monthly.
  // But Toggle default is Unchecked (Left = Annually).
  // So I should probably set the initial state to match the toggle.
  
  // If toggle is unchecked (Annually), show Annually.
  if (!toggle.checked) {
    monthlyPrices.forEach(price => price.classList.add('hidden'));
    annuallyPrices.forEach(price => price.classList.remove('hidden'));
  }
});
