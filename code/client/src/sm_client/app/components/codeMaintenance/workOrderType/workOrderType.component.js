// LINT_TAG B2EB49A3817DD07BDCC354F9C9C88952A9CA8883802C3A870CC886786565C1BC
'use strict';
import template from './workOrderType.html!text';
import controller from './workOrderType.controller';

let workOrderTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTypeComponent;