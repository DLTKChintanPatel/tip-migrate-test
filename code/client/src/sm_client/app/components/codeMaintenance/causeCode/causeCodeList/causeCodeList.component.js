// LINT_TAG D41AC1C8991B072811483DC2F3B7404C89B1E9F6F23BE5378F1244186FB3B602
'use strict';
import template from './causeCodeList.html!text';
import controller from './causeCodeList.controller';

let causeCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeListComponent;
