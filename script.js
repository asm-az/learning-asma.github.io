$(document).ready(function() {

    // 1. مصفوفة البيانات (Arrays/Objects)
    const myData = [
        { name: "برمجة الويب", category: "تقنية"},
        { name: "اللغة الإنجليزية", category: "لغات" },
        { name: "التصميم الجرافيكي", category: "فنون"},        
        { name: "إدارة البيانات", category: "تقنية"}
    ];

    // 2. دالة عرض البيانات (DOM Manipulation)
    function displayData(items) {
        const grid = $('#portfolio-grid');
        grid.empty();
        items.forEach(item => {
            grid.append(`
                <div class="col-md-3 mb-4">
                    <div class="card-item p-3 text-center bg-white shadow-sm border rounded">
                        <h5>${item.name}</h5>
                        <span class="badge bg-secondary">${item.category}</span>
                    </div>
                </div>
            `);
        });
        $('.card-item').hide().fadeIn(500);
    }

    displayData(myData);

    // 3. برمجة خانة البحث (Events & Filter)
    $('.filter-btn').on('click', function () {
    const selectedPhase = $(this).data('phase');

    if (selectedPhase === 'all') {
        displayData(myData);
    } else {
        const filteredData = myData.filter(item => item.phase === selectedPhase);
        displayData(filteredData);
    }
});
    
    // 4. ميزة الوضع الليلي (Dark Mode Toggle)
    $('#themeToggle').on('click', function() {
        $('body').toggleClass('dark-mode');
        
        if ($('body').hasClass('dark-mode')) {
            $(this).text('الوضع المضيء');
        } else {
            $(this).text('الوضع الليلي');
        }
    });

    // 5. معالجة نموذج التواصل (Submit Event)
    $('#myContactForm').on('submit', function() {
        e.preventDefault();
        alert('شكراً لك ، تم إرسال الرسالة بنجاح!');
        this.reset(); 
    });

});
