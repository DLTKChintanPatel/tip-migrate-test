'use strict';
import template from './dataManager.html';
import controller from './dataManager.controller';

let dataManagerComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dataManagerComponent;
