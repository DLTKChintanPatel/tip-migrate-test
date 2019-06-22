'use strict';
import template from './woOpStepRel.html!text';
import controller from './woOpStepRel.controller';

let woOpStepRelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default woOpStepRelComponent;
