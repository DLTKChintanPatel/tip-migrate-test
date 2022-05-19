'use strict';
import template from './viewMonthlyResults.html-modified.js';
import controller from './viewMonthlyResults.controller';

let viewMonthlyResultsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default viewMonthlyResultsComponent;