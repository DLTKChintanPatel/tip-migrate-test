// LINT_TAG 7CDA78420E968DE42CEAF1454DE6C19E7732C6D7E52B2B427E1E959F9BD7C495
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