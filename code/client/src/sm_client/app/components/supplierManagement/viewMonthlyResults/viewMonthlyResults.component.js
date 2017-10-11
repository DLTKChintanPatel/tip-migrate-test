'use strict';
import template from './viewMonthlyResults.html!text';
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