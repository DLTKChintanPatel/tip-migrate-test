'use strict';
import template from './woBOM.html!text';
import controller from './woBOM.controller';

let woBOMComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default woBOMComponent;
