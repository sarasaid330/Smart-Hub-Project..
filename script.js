let currentActiveAbsenceId = null;
let currentStatusSpanId = null;
let currentPeriodIndex = null;

function showView(viewId, element) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-links li').forEach(li => li.classList.remove('active'));

    const target = document.getElementById(viewId + '-view');
    if (target) target.classList.add('active');
    if (element) element.classList.add('active');
}

function runMatch(absentTeacher, subject, grade, period, bestSubstitute, absenceId, statusId) {
    currentActiveAbsenceId = absenceId;
    currentStatusSpanId = statusId;
    currentPeriodIndex = (period === 'Period 3') ? 1 : 2;

    document.getElementById('absentTeacherName').innerText = `${absentTeacher} (${subject} - ${grade} - ${period})`;
    document.getElementById('bestMatchName').innerText = `${bestSubstitute} (Recommended Substitute)`;
    document.getElementById('matchDetails').innerText = `Available during ${period} • Qualified for ${subject} • Suitable for ${grade}`;

    const teachersNav = document.querySelectorAll('.nav-links li')[1];
    showView('teachers', teachersNav);
}

function confirmAssignment() {
    alert("تم تأكيد إسناد الحصة للمدرس البديل بنجاح! 🎉");

    if (currentActiveAbsenceId) {
        const cardToRemove = document.getElementById(currentActiveAbsenceId);
        if (cardToRemove) {
            cardToRemove.remove();
        }
    }

    if (currentPeriodIndex) {
        const cell = document.getElementById(`sched-cell-${currentPeriodIndex}`);
        if (cell) {
            cell.className = "alert-cell resolved-cell";
            if (currentPeriodIndex === 1) {
                cell.innerHTML = `Math (Covered by Ms. Sara) - <span class="badge-approved">Assigned</span>`;
            } else {
                cell.innerHTML = `Physics (Covered by Mr. Omar) - <span class="badge-approved">Assigned</span>`;
            }
        }
    }

    const countElement = document.getElementById('absenceCount');
    let currentCount = parseInt(countElement.innerText);
    if (currentCount > 0) {
        countElement.innerText = currentCount - 1;
    }

    const dashboardNav = document.querySelectorAll('.nav-links li')[0];
    showView('dashboard', dashboardNav);
    
    currentActiveAbsenceId = null;
    currentStatusSpanId = null;
    currentPeriodIndex = null;
}