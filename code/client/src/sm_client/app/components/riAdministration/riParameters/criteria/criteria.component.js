// LINT_TAG 9269AB4DC803D846FD0DE56EA5471AFE69A8DC5562ED17CB06B279218AD5224F
'use strict';
import template from './criteria.html-modified.js';
import controller from './criteria.controller';

let criteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaComponent;
