'use strict';
import template from './riSpecificCriteriaDetail.html!text';
import controller from './riSpecificCriteriaDetail.controller';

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
