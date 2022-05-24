'use strict';
import template from './auditScheduling.html-modified.js';
import controller from './auditSchedulingState.controller';

let auditSchedulingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default auditSchedulingComponent;
