'use strict';

import template from './ncTaskPlanTemplateResult.html-modified.js';
import controller from './ncTaskPlanTemplateResult.controller';

let ncTaskPlanTemplateResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTaskPlanTemplateResultComponent;