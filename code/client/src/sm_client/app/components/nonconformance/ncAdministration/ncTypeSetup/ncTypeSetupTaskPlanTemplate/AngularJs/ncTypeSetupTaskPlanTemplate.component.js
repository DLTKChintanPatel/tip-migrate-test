'use strict';

import template from '../ncTypeSetupTaskPlanTemplate.html-modified.js';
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