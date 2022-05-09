'use strict';
import template from './trainingManagement.html';
import controller from './trainingManagementState.controller';

let trainingManagementComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default trainingManagementComponent;