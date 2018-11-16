// LINT_TAG 55F09E6C873314267C2D80C62D55F42713CB7CB96E37007F0011995955E003C2
'use strict';

import template from './auditScheduleCalendarReport.html!text';
import controller from './auditScheduleCalendarReport.controller';

let auditScheduleCalendarReportComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default auditScheduleCalendarReportComponent;