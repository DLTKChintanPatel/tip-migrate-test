'use strict';

import template from './mdManufacturingPlanOperationCodeList.html!text';
import controller from './mdManufacturingPlanOperationCodeList.controller';

let mdManufacturingPlanOperationCodeListComponent = function() {
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdManufacturingPlanOperationCodeListComponent;