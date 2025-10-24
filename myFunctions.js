// myFunctions.js

$(document).ready(function() {

    // الوظيفة: إظهار وإخفاء تفاصيل التطبيق في صفحة apps.html
    $('.details-checkbox').on('change', function() {
        if ($(this).is(':checked')) {
            $(this).closest('tr').next('.details-row').fadeIn();
        } else {
            $(this).closest('tr').next('.details-row').fadeOut();
        }
    });

    // الوظيفة: معالجة إرسال النموذج في صفحة add_app.html
    $('#addAppForm').on('submit', function(event) {
        event.preventDefault(); // منع الإرسال الافتراضي للنموذج

        let isValid = true;
        $('.error-message').hide(); // إخفاء كل رسائل الخطأ عند كل محاولة إرسال

        // 1. التحقق من اسم التطبيق
        const appName = $('#appName').val();
        const appNameRegex = /^[A-Za-z]+$/;
        if (!appNameRegex.test(appName)) {
            $('#appNameError').text('اسم التطبيق يجب أن يحتوي على أحرف هجائية إنكليزية فقط وبدون فراغات.').show();
            isValid = false;
        }

        // 2. التحقق من اسم الشركة المصنعة
        const companyName = $('#companyName').val();
        const companyNameRegex = /^[A-Za-z0-9]+$/;
        if (!companyNameRegex.test(companyName)) {
            $('#companyNameError').text('اسم الشركة يجب أن يحتوي على أحرف هجائية إنكليزية وأرقام.').show();
            isValid = false;
        }

        // 3. التحقق من رابط الموقع الإلكتروني
        const websiteUrl = $('#websiteUrl').val();
        try {
            new URL(websiteUrl);
        } catch (_) {
            $('#websiteUrlError').text('الرجاء إدخال رابط موقع إلكتروني صحيح (URL).').show();
            isValid = false;
        }
        
        // 4. التحقق من حقول أخرى (مجال الاستخدام والشرح)
        if ($('#fieldOfUse').val() === "") {
             $('#fieldOfUseError').text('الرجاء اختيار مجال الاستخدام.').show();
             isValid = false;
        }
        if ($('#description').val().trim() === "") {
             $('#descriptionError').text('الرجاء كتابة شرح مختصر.').show();
             isValid = false;
        }


        // إذا كانت جميع المدخلات صحيحة
        if (isValid) {
            // تجميع بيانات التطبيق الجديد
            const newApp = {
                name: appName,
                company: companyName,
                field: $('#fieldOfUse').val(),
                isFree: $('input[name="isFree"]:checked').val(),
                url: websiteUrl,
                description: $('#description').val()
            };

            // حفظ البيانات في localStorage
            let apps = JSON.parse(localStorage.getItem('ai_apps')) || [];
            apps.push(newApp);
            localStorage.setItem('ai_apps', JSON.stringify(apps));

            // الانتقال إلى صفحة عرض التطبيقات
            window.location.href = 'apps.html';
        }
    });

    // الوظيفة: تحميل التطبيقات من localStorage وعرضها في جدول apps.html
    if (window.location.pathname.endsWith('apps.html')) {
        const apps = JSON.parse(localStorage.getItem('ai_apps')) || [];
        const appsTableBody = $('#appsTableBody');

        if (apps.length > 0) {
            apps.forEach(app => {
                const isFreeText = app.isFree === 'true' ? 'مجاني' : 'غير مجاني';
                const newRow = `
                    <tr>
                        <td>${app.name}</td>
                        <td>${app.company}</td>
                        <td>${app.field}</td>
                        <td>${isFreeText}</td>
                        <td><input type="checkbox" class="details-checkbox"></td>
                    </tr>
                    <tr class="details-row">
                        <td colspan="5">
                            <div>
                                <img src="https://via.placeholder.com/100" alt="Logo">
                                <strong>شرح مختصر:</strong> ${app.description}<br>
                                <strong>الموقع الإلكتروني:</strong> <a href="${app.url}" target="_blank">${app.url}</a><br>
                                <hr>
                                <strong>ملف وسائط:</strong> (لا يوجد ملف متاح للتطبيق المضاف حديثاً)
                            </div>
                        </td>
                    </tr>
                `;
                appsTableBody.append(newRow);
            });
            
            // إعادة تفعيل مستمع الأحداث للحقول الجديدة
            $('.details-checkbox').off('change').on('change', function() {
                if ($(this).is(':checked')) {
                    $(this).closest('tr').next('.details-row').fadeIn();
                } else {
                    $(this).closest('tr').next('.details-row').fadeOut();
                }
            });
        }
    }
});