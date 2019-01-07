// LINT_TAG 8C5D0C300CA090CEBCAFFE46B5F24499BF1529263542513EF2D09EB83105DD58
'use strict';
import template from './riCriteriaStatusQuery.html!text';
import controller from './riCriteriaStatusQuery.controller';

let riCriteriaStatusQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaStatusQueryComponent;
