// LINT_TAG F8AE15E0D2D83A81F7B91F405D02E21E2C365A47C668DE3B8FD42C6FA91D5457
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