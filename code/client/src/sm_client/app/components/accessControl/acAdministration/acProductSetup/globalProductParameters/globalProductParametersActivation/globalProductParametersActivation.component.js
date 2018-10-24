// LINT_TAG 648E2024AAA32A5AAF719D19EAE8C22DBF1335D9DDE5A96235DA8C90F6CFB69D
'use strict';

import template from './globalProductParametersActivation.html!text';
import controller from './globalProductParametersActivation.controller';

let globalProductParametersActivationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default globalProductParametersActivationComponent;