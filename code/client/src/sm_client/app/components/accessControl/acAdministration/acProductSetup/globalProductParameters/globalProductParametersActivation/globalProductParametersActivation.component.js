// LINT_TAG 7D7BB7B3A6D95FC4D1008E9D907830D9233FB523FDF72503DCE7D0681C289569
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