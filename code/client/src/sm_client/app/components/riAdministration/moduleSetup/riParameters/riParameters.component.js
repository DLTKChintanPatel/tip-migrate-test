// LINT_TAG E5812EB0F5E1DA0AF81379E124A4544AEB1947B6DC4EBD9BC49AE3DBFA6732
'use strict';
import template from './riParameters.html!text';
import controller from './riParametersState.controller';

let riParametersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riParametersComponent;