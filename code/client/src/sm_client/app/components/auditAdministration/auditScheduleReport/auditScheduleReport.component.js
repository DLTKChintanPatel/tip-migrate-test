// LINT_TAG C8FEC930871E49F57CC5254EDD89B433DA73D820516F9166BADD5B431A10592E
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