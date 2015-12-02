'use strict';
import '/styles/devExTheme.css!';
import template from './tcdeviceapproval.html!text';
import controller from './tcdeviceapproval.controller';
import './tcdeviceapproval.css!';

let tcdeviceapprovalComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tcdeviceapprovalComponent;
