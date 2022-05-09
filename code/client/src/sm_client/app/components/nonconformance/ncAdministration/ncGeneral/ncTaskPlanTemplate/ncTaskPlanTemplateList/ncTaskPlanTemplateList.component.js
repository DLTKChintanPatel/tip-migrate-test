'use strict';

import template from './ncTaskPlanTemplateList.html';
import controller from './ncTaskPlanTemplateList.controller';

let ncTaskPlanTemplateListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTaskPlanTemplateListComponent;