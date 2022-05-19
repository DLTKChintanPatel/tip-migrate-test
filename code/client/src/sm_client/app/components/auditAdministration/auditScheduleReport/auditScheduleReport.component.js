// LINT_TAG 8B0A1B5E97375B76FD95030651ED05DA1EC2A572ED9C1146DDA3825A31C4AB6F
'use strict';

import template from './auditScheduleReport.html-modified.js';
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