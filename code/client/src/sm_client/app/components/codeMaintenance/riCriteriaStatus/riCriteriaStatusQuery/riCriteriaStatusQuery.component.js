// LINT_TAG D4DC863A12397DBED87A94D7DB4D19F06E5FC31CFEF724B8C84879E029026DE4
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
