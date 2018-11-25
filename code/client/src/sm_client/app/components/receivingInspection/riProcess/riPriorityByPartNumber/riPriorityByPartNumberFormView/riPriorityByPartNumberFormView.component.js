// LINT_TAG 1A0B8BD7170CE40E726ACBB629883F77FCED6AD78407F3DB301E4B3645C0BE5
'use strict';
import template from './riPriorityByPartNumberFormView.html!text';
import controller from './riPriorityByPartNumberFormView.controller';

let riPriorityByPartNumberFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPartNumberFormViewComponent;
