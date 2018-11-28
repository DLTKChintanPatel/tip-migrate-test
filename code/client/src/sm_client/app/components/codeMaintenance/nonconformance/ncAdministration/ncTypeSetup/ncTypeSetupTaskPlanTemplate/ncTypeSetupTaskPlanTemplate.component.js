// LINT_TAG 5F90AC0609003038367A44664D1573009FC2703CEB24206F77FB0455C89BD283
'use strict';

import template from './ncTypeSetupTaskPlanTemplate.html!text';
import controller from './ncTypeSetupTaskPlanTemplate.controller';

let ncTypeSetupTaskPlanTemplateComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupTaskPlanTemplateComponent;