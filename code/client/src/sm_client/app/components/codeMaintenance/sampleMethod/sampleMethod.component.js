// LINT_TAG 33591D822DB6BFC83F647C59C04F686306FD7F4761B8C7AF5302ABEBFA7DE98D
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