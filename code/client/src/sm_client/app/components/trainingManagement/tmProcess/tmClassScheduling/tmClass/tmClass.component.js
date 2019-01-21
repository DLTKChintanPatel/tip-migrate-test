// LINT_TAG C8A07DB3C8E7EDCCD3D958705DB74EA99DB378384907D811A6D8AB7E230C96BE
'use strict';
import template from './tmClass.html!text';
import controller from './tmClass.controller';

let tmClassSchedulingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmClassSchedulingComponent;
