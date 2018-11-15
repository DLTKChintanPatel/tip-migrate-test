// LINT_TAG 99C25F5C548DA7ECF17C9DB59B05FAB8BD96E74442B1B454CCD28793F175D6E4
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