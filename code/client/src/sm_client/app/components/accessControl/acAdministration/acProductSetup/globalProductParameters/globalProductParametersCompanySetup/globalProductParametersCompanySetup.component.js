// LINT_TAG B941C11D26BC4FC417CF6CB76AC1A4B60C63618C1CF6864F2A237EF691B3CC02
'use strict';

import template from './globalProductParametersCompanySetup.html-modified.js';
import controller from './globalProductParametersCompanySetup.controller';

let globalProductParametersCompanySetupComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default globalProductParametersCompanySetupComponent;