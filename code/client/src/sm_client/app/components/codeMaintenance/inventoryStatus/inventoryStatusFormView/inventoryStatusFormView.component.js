'use strict';
import template from './inventoryStatusFormView.html!text';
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