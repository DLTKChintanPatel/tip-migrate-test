'use strict';
import template from './trainingManagement.html-modified.js';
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