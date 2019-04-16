'use strict';

import template from './mdManufacturingPlanOperationCode.html!text';
import controller from './mdManufacturingPlanOperationCode.controller';

let mdManufacturingPlanOperationCodeComponent = function() {
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdManufacturingPlanOperationCodeComponent;