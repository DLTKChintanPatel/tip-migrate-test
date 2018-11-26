'use strict';

import template from './ncTypeSetupTaskPlanTemplate.html!text';
import controller from './ncTypeSetupTaskPlanTemplate.controller';

let ncTypeSetupTaskPlanTemplateComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupTaskPlanTemplateComponent;