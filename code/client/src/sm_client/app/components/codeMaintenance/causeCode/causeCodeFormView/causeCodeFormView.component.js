// LINT_TAG AD9B1EFA7BC848842FD5EA91D65E0FAF41299E26B064E8C37B28A625A16F932B
'use strict';
import template from './causeCodeFormView.html!text';
import controller from './causeCodeFormView.controller';

let causeCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeFormViewComponent;
