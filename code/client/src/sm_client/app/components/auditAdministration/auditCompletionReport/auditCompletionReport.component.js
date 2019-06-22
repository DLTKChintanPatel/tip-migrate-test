'use strict';

import template from './auditCompletionReport.html!text';
import controller from './auditCompletionReport.controller';

let auditCompletionReportComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default auditCompletionReportComponent;