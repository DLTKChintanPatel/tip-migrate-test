'use strict';
import template from './sourceResults.html!text';
import controller from './sourceResults.controller';

let sourceResultsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceResultsComponent;
