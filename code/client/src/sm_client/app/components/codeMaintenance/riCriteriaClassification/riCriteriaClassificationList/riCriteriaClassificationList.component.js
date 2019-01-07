// LINT_TAG D4398194C62A8F0C9A93DBB8D5FD6DEE9E6A428CD0B194644E2015C5049DE942
'use strict';
import template from './riCriteriaClassificationList.html!text';
import controller from './riCriteriaClassificationList.controller';

let riCriteriaClassificationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaClassificationListComponent;
