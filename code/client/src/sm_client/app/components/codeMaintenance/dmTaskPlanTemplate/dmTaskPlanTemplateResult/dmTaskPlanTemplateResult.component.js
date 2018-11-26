'use strict';

import template from './dmTaskPlanTemplateResult.html!text';
import controller from './dmTaskPlanTemplateResult.controller';

let dmTaskPlanTemplateResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTaskPlanTemplateResultComponent;