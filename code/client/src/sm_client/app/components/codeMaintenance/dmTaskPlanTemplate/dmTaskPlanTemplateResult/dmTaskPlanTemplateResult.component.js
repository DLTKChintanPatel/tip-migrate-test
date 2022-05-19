// LINT_TAG 2D0D262443AA046D6C6E48B2E65E9887A96DE5E15A28F1C90D916C16294ADB1C
'use strict';

import template from './dmTaskPlanTemplateResult.html-modified.js';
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