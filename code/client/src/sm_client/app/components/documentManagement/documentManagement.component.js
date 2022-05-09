'use strict';
import template from './documentManagement.html';
import controller from './documentManagementState.controller';

let documentManagementComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default documentManagementComponent;