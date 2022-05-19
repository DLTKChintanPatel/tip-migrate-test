'use strict';
import template from './inventoryStatusList.html-modified.js';
import controller from './inventoryStatusList.controller'

let inventoryStatusListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inventoryStatusListComponent;