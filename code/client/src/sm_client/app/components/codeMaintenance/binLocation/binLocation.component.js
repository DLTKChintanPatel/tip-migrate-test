'use strict';
import template from './binLocation.html';
import controller from './binLocation.controller';

let binLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default binLocationComponent;