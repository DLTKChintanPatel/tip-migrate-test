'use strict';
import template from './documentManagement.html!text';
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