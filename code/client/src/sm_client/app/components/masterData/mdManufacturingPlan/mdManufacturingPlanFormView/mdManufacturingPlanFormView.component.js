'use strict';

import template from './mdManufacturingPlanFormView.html-modified.js';
import controller from './mdManufacturingPlanFormView.controller';

let mdManufacturingPlanFormViewComponent = function() {
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdManufacturingPlanFormViewComponent;