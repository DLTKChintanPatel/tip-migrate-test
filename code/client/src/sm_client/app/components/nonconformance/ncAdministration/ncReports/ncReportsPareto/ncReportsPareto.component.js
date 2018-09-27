// LINT_TAG 4E7254E918A94F4B80B206C77D7193836D1EC0E5B9914CFFF55DB3280D762DDD
'use strict';

import template from './ncReportsPareto.html!text';
import controller from './ncReportsPareto.controller';

let ncReportsParetoComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncReportsParetoComponent;