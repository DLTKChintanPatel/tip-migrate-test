'use strict';
import template from './auditSchedulingQuery.html-modified.js';
import controller from './auditSchedulingQuery.controller';

let auditSchedulingQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default auditSchedulingQueryComponent;
