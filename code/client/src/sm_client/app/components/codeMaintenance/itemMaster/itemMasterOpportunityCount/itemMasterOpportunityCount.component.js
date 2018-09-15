// LINT_TAG 70A6A422410AF1458483D707FF1DCD2D8ED826DB90BB17E4D0B1482CEB6A4DFA
'use strict';
import template from './itemMasterOpportunityCount.html!text';
import controller from './itemMasterOpportunityCount.controller';

let itemMasterOpportunityCountComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterOpportunityCountComponent;
