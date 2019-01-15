// LINT_TAG 9C2F13C6D3E902252D19286EDE1DAF20136507AD47D916FF39E1893FAB794BA4
'use strict';
import template from './eventLocationQuery.html!text';
import controller from './eventLocationQuery.controller';

let eventLocationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default eventLocationQueryComponent;
