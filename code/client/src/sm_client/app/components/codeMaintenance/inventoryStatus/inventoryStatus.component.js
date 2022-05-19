'use strict';
import template from './inventoryStatus.html-modified.js';
import controller from './inventoryStatusState.controller'

let inventoryStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inventoryStatusComponent;