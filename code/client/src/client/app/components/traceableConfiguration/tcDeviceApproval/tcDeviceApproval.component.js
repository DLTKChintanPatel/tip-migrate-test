'use strict';

import template from './tcDeviceApproval.html!text';
import controller from './tcDeviceApproval.controller';

let tcDeviceApprovalComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tcDeviceApprovalComponent;
