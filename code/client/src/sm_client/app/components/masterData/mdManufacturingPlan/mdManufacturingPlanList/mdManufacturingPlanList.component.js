'use strict';

import template from './mdManufacturingPlanList.html-modified.js';
import controller from './mdManufacturingPlanList.controller';

let mdManufacturingPlanListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdManufacturingPlanListComponent;