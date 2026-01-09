$(document).ready(function() {
    // DOM Manipulation: Change content when the button is clicked
    $('#changeContentButton').click(function() {
        $('#dynamicContent').fadeIn();  // Fade in the dynamic content
    });

    // Event Handling: Show alert on hover
    $('#changeContentButton').hover(function() {
        alert('تم التمرير على الزر!');
    });

    // Event Handling: Handle form submit (for example, if there's a form to submit)
    $('#dynamic-content-section form').submit(function(event) {
        event.preventDefault();  // Prevent default form submission
        alert('تم إرسال البيانات بنجاح!');
    });

    // Loops & Conditions: Display data dynamically (e.g., list of jobs)
    let jobData = [
        {title: "مطور ويب", skills: "HTML، CSS، JavaScript، React"},
        {title: "مصمم جرافيك", skills: "Photoshop، Illustrator"},
        {title: "محلل بيانات", skills: "Excel، SQL، Python"}
    ];

    jobData.forEach(function(job) {
        let jobHtml = `<div class="col-md-4">
                        <div class="card">
                            <div class="card-body">
                                <h4 class="card-title">${job.title}</h4>
                                <p class="card-text">المهارات المطلوبة: ${job.skills}</p>
                            </div>
                        </div>
                    </div>`;
        $('#jobs').append(jobHtml);  // Append the job data to the job list section
    });

    // jQuery Animation: Slide up effect for portfolio images
    $('.portfolio-item').hover(function() {
        $(this).find('.portfolio-caption').slideDown();
    }, function() {
        $(this).find('.portfolio-caption').slideUp();
    });
});
