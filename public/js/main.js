document.addEventListener('DOMContentLoaded', function() {
  // Enable Bootstrap tooltips
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });

  // Enable Bootstrap popovers
  const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
  popoverTriggerList.map(function (popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl);
  });

  // Fee payment form validation
  const feeForm = document.getElementById('feePaymentForm');
  if (feeForm) {
    feeForm.addEventListener('submit', function(event) {
      const amountPaid = document.getElementById('amountPaid').value;
      const totalAmount = document.getElementById('totalAmount').value;
      
      if (parseFloat(amountPaid) <= 0) {
        event.preventDefault();
        alert('Amount paid must be greater than zero');
      } else if (parseFloat(amountPaid) > parseFloat(totalAmount)) {
        event.preventDefault();
        alert('Amount paid cannot exceed the total fee amount');
      }
    });
  }

  // Student search functionality
  const studentSearch = document.getElementById('studentSearch');
  if (studentSearch) {
    studentSearch.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase();
      const studentRows = document.querySelectorAll('.student-row');
      
      studentRows.forEach(row => {
        const studentName = row.querySelector('.student-name').textContent.toLowerCase();
        const regNumber = row.querySelector('.reg-number').textContent.toLowerCase();
        
        if (studentName.includes(searchTerm) || regNumber.includes(searchTerm)) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  }

  // Print result functionality
  const printResultBtn = document.getElementById('printResult');
  if (printResultBtn) {
    printResultBtn.addEventListener('click', function() {
      window.print();
    });
  }
});