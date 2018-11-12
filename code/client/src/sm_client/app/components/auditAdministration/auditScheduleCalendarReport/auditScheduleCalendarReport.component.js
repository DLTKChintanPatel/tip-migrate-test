// LINT_TAG 1CA2581CE69DA22B9B60FBBB92AEAA42BFAFD9055F43C66129735EB10AFDDE70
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