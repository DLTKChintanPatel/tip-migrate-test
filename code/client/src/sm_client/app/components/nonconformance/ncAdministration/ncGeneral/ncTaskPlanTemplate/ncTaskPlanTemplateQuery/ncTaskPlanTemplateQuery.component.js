'use strict';

import template from './ncTaskPlanTemplateQuery.html!text';
import controller from './ncTaskPlanTemplateQuery.controller';

let ncTaskPlanTemplateQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTaskPlanTemplateQueryComponent;