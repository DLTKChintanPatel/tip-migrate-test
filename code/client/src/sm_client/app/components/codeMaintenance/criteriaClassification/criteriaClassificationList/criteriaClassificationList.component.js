// LINT_TAG 4D220F8F16DF10531333CB9C76A027A6B5ABB45FA37A42BE49E36776473D4F68
'use strict';
import template from './criteriaClassificationList.html!text';
import controller from './criteriaClassificationList.controller';

let criteriaClassificationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaClassificationListComponent;
