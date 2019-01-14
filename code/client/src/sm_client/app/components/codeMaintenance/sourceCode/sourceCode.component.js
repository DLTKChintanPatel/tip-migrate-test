// LINT_TAG F9223224FC06FBBC3049E4524992C4227DD27A24A3D39D424269F3E9FB754202
'use strict';
import template from './sourceCode.html!text';
import controller from './sourceCodeState.controller';

let sourceCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeComponent;