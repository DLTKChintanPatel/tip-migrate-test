// LINT_TAG 14F17420B7FB02DD72768BEC63981FA864DC782CBF4BEC4E746AA262244EAB5
'use strict';
import template from './tmTrainingMethod.html!text';
import controller from './tmTrainingMethod.controller';

let tmTrainingMethodComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingMethodComponent;