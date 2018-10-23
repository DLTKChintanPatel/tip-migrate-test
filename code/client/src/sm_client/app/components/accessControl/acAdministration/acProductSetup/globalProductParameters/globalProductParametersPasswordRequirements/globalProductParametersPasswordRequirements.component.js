// LINT_TAG 82D1B432E63D23F9D67CFECA360AE687C61C00F4CB07CB1EC698392CE046DDB0
'use strict';

import template from './globalProductParametersPasswordRequirements.html!text';
import controller from './globalProductParametersPasswordRequirements.controller';

let globalProductParametersPasswordRequirementsComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default globalProductParametersPasswordRequirementsComponent;