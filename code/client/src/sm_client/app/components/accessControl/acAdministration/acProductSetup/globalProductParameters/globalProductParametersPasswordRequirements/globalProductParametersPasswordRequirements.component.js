// LINT_TAG F3AAD1C793D6AB67F65932841126B4A9BC77B309AA9C3E888B0F34B17FE3269A
'use strict';

import template from './globalProductParametersPasswordRequirements.html-modified.js';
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