// LINT_TAG 8FABFFB739EB09956B512169F81294E7B975C1B5B27DD7701DB2804DD07C8FC1
'use strict';
import template from './ipGlobalParamsValidation.html-modified.js';
import controller from './ipGlobalParamsValidation.controller';

let ipGlobalParamsValidationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipGlobalParamsValidationComponent;
