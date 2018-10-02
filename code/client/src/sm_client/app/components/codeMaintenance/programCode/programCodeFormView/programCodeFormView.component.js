// LINT_TAG A8E8ED170C9ED57E8879EF4BBF64E5A623F9E335048A4EF87AE406650CE2E38C
'use strict';
import template from './programCodeFormView.html!text';
import controller from './programCodeFormView.controller';

let programCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeFormViewComponent;
