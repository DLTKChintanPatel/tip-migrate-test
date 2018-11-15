// LINT_TAG A8EE9863C0295685360EA0FDED8D816EB86BF49394C0FC4318ACFFD22AC9EC73
'use strict';

import template from './auditScheduleReport.html!text';
import controller from './auditScheduleReport.controller';

let auditScheduleReportComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default auditScheduleReportComponent;