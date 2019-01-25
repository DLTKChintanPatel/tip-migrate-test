// LINT_TAG 4C1929184270E838F0264294402028112F5F2E60C4325AB8C244D9E6E582C677
'use strict';
import template from './chEscalationQuery.html!text';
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
