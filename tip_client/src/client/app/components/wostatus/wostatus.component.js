'use strict';
import template from './wostatus.html!text';
import controller from './wostatus.controller';

let wostatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default wostatusComponent;
