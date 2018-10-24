// LINT_TAG 98EC5667D3D5EF7B9360E68F659E9F76892F55C855C118359DCBDA1B57A45D2C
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