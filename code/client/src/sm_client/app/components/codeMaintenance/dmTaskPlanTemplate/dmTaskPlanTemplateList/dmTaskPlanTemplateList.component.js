'use strict';

import template from './dmTaskPlanTemplateList.html!text';
import controller from './dmTaskPlanTemplateList.controller';

let dmTaskPlanTemplateListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTaskPlanTemplateListComponent;