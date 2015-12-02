'use strict';
import '/styles/devExTheme.css!';
import template from './tcDeviceApproval.html!text';
import controller from './tcDeviceApproval.controller';
import './tcDeviceApproval.css!';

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
