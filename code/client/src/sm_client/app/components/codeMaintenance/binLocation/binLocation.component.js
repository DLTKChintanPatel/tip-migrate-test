'use strict';
import template from './binLocation.html!text';
import controller from './binLocationState.controller';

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