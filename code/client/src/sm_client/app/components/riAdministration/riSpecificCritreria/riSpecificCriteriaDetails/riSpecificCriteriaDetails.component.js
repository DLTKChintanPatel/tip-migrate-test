'use strict';
import template from './riSpecificCriteriaDetails.html!text';
import controller from './riSpecificCriteriaDetails.controller';

let riSpecificCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riSpecificCriteriaDetailComponent;
