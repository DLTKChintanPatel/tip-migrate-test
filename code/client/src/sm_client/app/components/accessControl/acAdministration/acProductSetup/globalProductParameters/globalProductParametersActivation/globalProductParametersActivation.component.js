// LINT_TAG A5A65ECF207521B2A7D974F2F0AEF886B75E194B15E394B40314EC64F57936EA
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