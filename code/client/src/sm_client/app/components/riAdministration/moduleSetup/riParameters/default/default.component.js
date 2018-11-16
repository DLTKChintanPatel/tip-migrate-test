// LINT_TAG 313EC572E2BE533A718D20EA18E32713EF3AF28A09F8EDC9D6B590B77E86EE6D
'use strict';
import template from './default.html!text';
import controller from './default.controller';

let defaultComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defaultComponent;
