// LINT_TAG 619DE713BD66B87BA44D5DE9670EC238DA85FF6A3BADDAB7901EF53F9F81D7E
'use strict';

import template from './globalProductParametersCompanySetup.html!text';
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