// LINT_TAG C0CAC3E1EB818E12465A5487CC524859A9BAE25397D4545EBD6D439F6EFFB02F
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