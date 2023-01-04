// LINT_TAG 92CC08C2E142B1597501AF50A9ECF11500087963A8C0806187C7461A8E113127
'use strict';

import template from './globalProductParametersActivation.html-modified.js';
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