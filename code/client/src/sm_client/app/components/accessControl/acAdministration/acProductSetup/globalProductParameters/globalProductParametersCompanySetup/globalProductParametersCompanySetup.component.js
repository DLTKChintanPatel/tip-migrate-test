// LINT_TAG E09CC5972807105775000EE2DD62B3C23D517D7A9E38AAE29BB7BB01C4D83083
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