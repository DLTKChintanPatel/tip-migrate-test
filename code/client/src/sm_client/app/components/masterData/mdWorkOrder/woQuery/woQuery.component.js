'use strict';
import template from './woQuery.html!text';
import controller from './woQuery.controller';

let woQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default woQueryComponent;
