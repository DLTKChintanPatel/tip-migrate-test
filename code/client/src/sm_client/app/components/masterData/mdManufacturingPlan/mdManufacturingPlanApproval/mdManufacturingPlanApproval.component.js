'use strict';

import template from './mdManufacturingPlanApproval.html!text';
import controller from './mdManufacturingPlanApproval.controller';

let mdManufacturingPlanApprovalComponent = function() {
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdManufacturingPlanApprovalComponent;