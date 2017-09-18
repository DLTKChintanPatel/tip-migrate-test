'use strict';
import template from './chart.html!text';
import controller from './chart.controller';

let chartComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chartComponent;