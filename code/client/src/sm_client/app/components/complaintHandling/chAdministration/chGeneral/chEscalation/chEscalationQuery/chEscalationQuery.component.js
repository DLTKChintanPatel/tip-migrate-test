// LINT_TAG 52E4780880C7C90D91CB548379799115D23CBEAF5A1AB84A97E4F5961CAE5AEE
'use strict';
import template from './chEscalationQuery.html-modified.js';
import controller from './chEscalationQuery.controller';

let chEscalationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chEscalationQueryComponent;
