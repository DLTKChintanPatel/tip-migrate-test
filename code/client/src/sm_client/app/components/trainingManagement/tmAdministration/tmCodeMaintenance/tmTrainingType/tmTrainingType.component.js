// LINT_TAG 1D1A1B6C50B76BDBFD5020959163FA2C7B6D8D6AF34E1D31A8CEA8086CF2B4D4
'use strict';
import template from './tmTrainingType.html!text';
import controller from './tmTrainingType.controller';

let tmTrainingTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingTypeComponent;