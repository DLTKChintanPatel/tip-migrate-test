// LINT_TAG 914DC3469BFF81C184B7E18A3BBD30F42780CF2D810461539901D72CB2589433
'use strict';
import template from './ipMaintenanceSerial.html!text';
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