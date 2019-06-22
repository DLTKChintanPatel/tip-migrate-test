'use strict';
import template from './sfeOrderStatus.html!text';
import controller from './sfeOrderStatus.controller';

let sfeOrderStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeOrderStatusComponent;
