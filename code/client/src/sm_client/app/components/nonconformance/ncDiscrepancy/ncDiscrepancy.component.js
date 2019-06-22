'use strict';
import template from './ncDiscrepancy.html!text';
import controller from './ncDiscrepancy.controller';

let ncDiscrepancyComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncDiscrepancyComponent;