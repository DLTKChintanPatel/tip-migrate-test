'use strict';
import template from './processMonthlyResults.html-modified.js';
import controller from './processMonthlyResultsState.controller';

let processMonthlyResultsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processMonthlyResultsComponent;