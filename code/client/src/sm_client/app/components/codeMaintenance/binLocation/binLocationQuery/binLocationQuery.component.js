'use strict';
import template from './binLocationQuery.html!text';
import controller from './binLocationQuery.controller';

let binLocationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default binLocationQueryComponent;
