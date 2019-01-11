// LINT_TAG 4F3065C85D7E1F83731461451CDB84F1AFC39AE841A3F5D28566061ED120B1BD
'use strict';
import template from './sampleMethod.html!text';
import controller from './sampleMethodState.controller';

let sampleMethodComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodComponent;