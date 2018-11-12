// LINT_TAG 5E05AE955F1720E53910AC9ACFDD49B1FDE686EAB87E8D33287F7602E2B86513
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