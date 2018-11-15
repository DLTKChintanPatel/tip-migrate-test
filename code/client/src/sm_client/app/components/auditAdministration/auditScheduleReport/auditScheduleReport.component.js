// LINT_TAG B72101A493C8FB6BFD9378CC23A2E2FF749C7D8A2F7D71DA26FF66AB0A12F26E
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