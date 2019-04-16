'use strict';

import template from './mdManufacturingPlanFormView.html!text';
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