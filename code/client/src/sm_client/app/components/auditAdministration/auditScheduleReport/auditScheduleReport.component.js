// LINT_TAG A6C2BC69C01A38DDF2003F409888CFFEE88D852FC5FB3118E1D0620F0C91F603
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