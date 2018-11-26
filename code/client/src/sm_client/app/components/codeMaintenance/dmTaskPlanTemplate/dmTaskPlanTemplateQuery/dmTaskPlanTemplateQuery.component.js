'use strict';

import template from './dmTaskPlanTemplateQuery.html!text';
import controller from './dmTaskPlanTemplateQuery.controller';

let dmTaskPlanTemplateQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTaskPlanTemplateQueryComponent;