// LINT_TAG 82F3F001762B42551F727208C8C0EB74E8169987E245C8B48300C914E213A22
'use strict';
import template from './spcParameters.html-modified.js';
import controller from './spcParametersState.controller';

let spcParametersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default spcParametersComponent;