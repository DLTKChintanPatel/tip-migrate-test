'use strict';
import template from './dashboard.html!text';
import controller from './dashboard.controller';

let dashboardComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dashboardComponent;
