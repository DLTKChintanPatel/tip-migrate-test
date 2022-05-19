'use strict';
import template from './inventoryStatusFormView.html-modified.js';
import controller from './inventoryStatusFormView.controller'

let inventoryStatusFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inventoryStatusFormViewComponent;