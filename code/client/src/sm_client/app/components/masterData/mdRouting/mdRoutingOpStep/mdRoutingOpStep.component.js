'use strict';
import template from './mdRoutingOpStep.html!text';
import controller from './mdRoutingOpStep.controller';

let mdRoutingOpStepComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdRoutingOpStepComponent;