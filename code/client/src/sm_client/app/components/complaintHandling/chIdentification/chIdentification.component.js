// LINT_TAG F9C268991EF17E751E65580D357622A81E5C1538AABE234AF36894BD75153663
'use strict';
import template from './chIdentification.html!text';
import controller from './chIdentification.controller';

let chIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chIdentificationComponent;
