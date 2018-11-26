// LINT_TAG C9A3E35A15289050F85C5B2E47FDB21A07DBC969A7A8620BA0A927E7F71502A1
'use strict';
import template from './amTypeActivation.html!text';
import controller from './amTypeActivation.controller';

let amTypeActivationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeActivationComponent;
