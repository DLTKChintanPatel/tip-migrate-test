'use strict';
import template from './auditSchedulingQuery.html!text';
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
