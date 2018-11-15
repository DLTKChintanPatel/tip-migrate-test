// LINT_TAG 3B6FA076F77EBF3227987734CB6E21932A1A1804A99640C0C525C1B961D0F819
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