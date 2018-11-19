// LINT_TAG 9A68E57FE45B7FD33D291702C37FAC0071B5A3754AC13442CAE013DD87690ED6
'use strict';
import template from './amTypeIntegration.html!text';
import controller from './amTypeIntegration.controller';

let amTypeIntegrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeIntegrationComponent;
