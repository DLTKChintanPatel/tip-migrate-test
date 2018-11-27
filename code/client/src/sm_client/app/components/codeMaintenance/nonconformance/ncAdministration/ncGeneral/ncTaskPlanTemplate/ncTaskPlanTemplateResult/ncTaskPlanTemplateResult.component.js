// LINT_TAG 2B5754F793678966DC588DE10A1132C8C00538F17C824C2D031F3DDDD2957292
'use strict';

import template from './ncTaskPlanTemplateResult.html!text';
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