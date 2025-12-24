document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculate-btn');
    const printBtn = document.getElementById('print-btn');
    const weightInput = document.getElementById('weight');
    const tableBody = document.querySelector('#doses-table tbody');
    const errorMessage = document.getElementById('error-message');

    const drugs = [
        { name: 'Amoxicillin', calculate: (wt) => wt / 2, unit: 'cc', route: 'IV', frequency: '12 hourly' },
        { name: 'Gentamicin', calculate: (wt) => wt * 0.1, unit: 'cc', route: 'IV', frequency: 'OD' },
        { name: 'Ampicillin', calculate: (wt) => wt / 2, unit: 'cc', route: 'IM', frequency: 'stat & 12 hourly' },
        { name: 'Flucloxacillin', calculate: (wt) => wt / 4, unit: 'cc', route: 'IV', frequency: 'stat & 6 hourly' },
        { name: 'Tazid', calculate: (wt) => wt / 2, unit: 'cc', route: 'IV', frequency: 'stat & BD' },
        { name: 'Amikacin', calculate: (wt) => wt * 0.1, unit: 'cc', route: 'IV', frequency: 'stat & BD' },
        { name: 'Ceftriaxone', calculate: (wt) => wt, unit: 'cc', route: 'IV', frequency: 'stat & daily' },
        { name: 'Sed (IV)', calculate: (wt) => wt * 0.3, unit: 'mg', route: 'IV', frequency: 'stat' },
        { name: 'Sed (PR)', calculate: (wt) => wt * 0.1, unit: 'ml', route: 'PR', frequency: 'stat' },
        { name: 'Barbit LD', calculate: (wt) => wt, unit: 'cc', route: 'IV', frequency: 'stat' },
        { name: 'Barbit MD', calculate: (wt) => wt / 8, unit: 'cc', route: 'IV', frequency: 'BD' },
        { name: 'Lasix', calculate: (wt) => wt * 0.1, unit: 'cc', route: 'IV', frequency: 'stat' },
        { name: 'Hypoglycaemia (10% DA)', calculate: (wt) => wt * 2, unit: 'ml', route: 'IV', frequency: 'stat' },
        { name: 'Meropenem (Sepsis)', calculate: (wt) => wt * 0.4, unit: 'cc', route: 'IV', frequency: 'TDS' },
        { name: 'Meropenem (Meningitis)', calculate: (wt) => wt * 0.8, unit: 'cc', route: 'IV', frequency: 'TDS' },
        { name: 'Vancomycin', calculate: (wt) => wt * 3, unit: 'cc', route: 'IV', frequency: 'stat & TDS' },
        { name: 'Adrenaline', calculate: (wt) => wt * 0.2, unit: 'cc', route: 'IV', frequency: 'stat' },
        { name: 'Omeprazole', calculate: (wt) => wt * 0.2, unit: 'cc', route: 'IV', frequency: 'daily' },
    ];

    function calculateDoses() {
        const weight = parseFloat(weightInput.value);

        errorMessage.textContent = '';
        tableBody.innerHTML = '';

        if (isNaN(weight) || weight <= 0) {
            errorMessage.textContent = 'Please enter a valid, positive weight.';
            return;
        }

        drugs.forEach(drug => {
            const dose = drug.calculate(weight);
            const row = document.createElement('tr');

            row.innerHTML = `
                <td>${drug.name}</td>
                <td>${dose.toFixed(2)}</td>
                <td>${drug.unit}</td>
                <td>${drug.route}</td>
                <td>${drug.frequency}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    calculateBtn.addEventListener('click', calculateDoses);
    
    weightInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            calculateDoses();
        }
    });

    printBtn.addEventListener('click', () => {
        if (tableBody.children.length > 0) {
            window.print();
        } else {
            errorMessage.textContent = 'Please calculate doses before printing.';
        }
    });
});
