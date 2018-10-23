// LINT_TAG 7E3477C39EEE2BAF0399F15B32154DDEEB071AE2391EA909105DEB4050FD01E7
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