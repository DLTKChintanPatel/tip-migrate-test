// LINT_TAG 62006A18B35168CA1FD2DE7B1DADEE7066F8E5D5BF360C158CFA0D250ADE9075
'use strict';
import template from './reportSetup.html-modified.js';
import controller from './reportSetup.controller';

let reportSetupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default reportSetupComponent;
