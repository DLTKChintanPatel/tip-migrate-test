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
