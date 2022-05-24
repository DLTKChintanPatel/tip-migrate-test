'use strict';
import template from './smProcessCapability.html-modified.js';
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
