// LINT_TAG F39B6DC8027849857963883496A8573CC6FA107F782F71864D62751328EDFC5A
'use strict';

import template from './caTaskPlanTemplateQuery.html-modified.js';
import controller from './caTaskPlanTemplateQuery.controller';

let caTaskPlanTemplateQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default caTaskPlanTemplateQueryComponent;
