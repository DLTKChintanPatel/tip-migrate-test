// LINT_TAG 4A809561D835F190D7CE2D145C85EE61154C0E713A636CF498EB2800DF9BAB9B
'use strict';
import template from './causeCode.html!text';
import controller from './causeCode.controller';

let causeCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeComponent;