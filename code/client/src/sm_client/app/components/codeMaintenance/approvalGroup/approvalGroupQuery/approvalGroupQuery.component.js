// LINT_TAG 1DF0DBBAA329D00CE6B52FF6DABEDE4676A0309CEF7B4CAC0CEC442D1B29B2
'use strict';
import template from './approvalGroupQuery.html!text';
import controller from './approvalGroupQuery.controller';

let approvalGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupQueryComponent;
