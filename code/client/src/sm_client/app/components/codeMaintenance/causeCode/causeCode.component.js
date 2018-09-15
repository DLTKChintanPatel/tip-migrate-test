// LINT_TAG FC19B6F39D418EB4CCD87ED282116ECB816F3D740FCEBA86CA7D52FD989CE6F6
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