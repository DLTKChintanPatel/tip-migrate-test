// LINT_TAG 1E683681D03716C80AF9C73942A48AC26E2EF2E3FE8882C394EA05A408ED872E
'use strict';
import template from './factoryCode.html!text';
import controller from './factoryCode.controller';

let factoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeComponent;
