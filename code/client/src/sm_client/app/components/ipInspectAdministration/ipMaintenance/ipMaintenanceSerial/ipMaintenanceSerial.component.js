// LINT_TAG 28C4D9CD69FEC8D9ACDCF6C8FC1C5BAEB2E236220F451BE73EE545A96A12E222
'use strict';
import template from './ipMaintenanceSerial.html-modified.js';
import controller from './ipMaintenanceSerial.controller';

let ipMaintenanceSerialComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipMaintenanceSerialComponent;