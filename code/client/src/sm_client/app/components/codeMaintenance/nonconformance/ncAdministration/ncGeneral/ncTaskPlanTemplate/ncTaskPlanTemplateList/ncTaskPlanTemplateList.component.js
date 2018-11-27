// LINT_TAG 41F5C7B73AC7E8E2013AEECB12286A5AE99D04FE575182DB30BE9793B9F3585D
'use strict';

import template from './ncTaskPlanTemplateList.html!text';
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