// LINT_TAG D6BCFCF03E800BD006ABA9954055C0A5E6EEBF2201154CA5E67F20D8DE6ECBD1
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