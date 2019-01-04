'use strict';
import template from './tmSetupEscalation.html!text';
import controller from './tmSetupEscalation.controller';

let tmSetupEscalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSetupEscalationComponent;
