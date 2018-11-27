// LINT_TAG D0E8F9249746BDD0ABFA1F6EE41014502BC69F451594DA05E46AB5EAA55AB79D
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