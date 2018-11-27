// LINT_TAG 74A9BBC785DEFB78F42F937C5BF018676F0C337767826FE6C64146F038565381
'use strict';

import template from './ncTypeSetupActivation.html!text';
import controller from '../ncTypeSetupState.controller';

let ncTypeSetupActivationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupActivationComponent;