'use strict';
import template from './smProcessCapability.html!text';
import controller from './smProcessCapability.controller';

let smProcessCapabilityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smProcessCapabilityComponent;
