// LINT_TAG 62BC098921F50B0E90BAC69F8AC53ACB36F7DD38B0EB5BA1FCE091A5809C4586
'use strict';
import template from './taskCodeFormView.html!text';
import controller from './taskCodeFormView.controller';

let taskCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeFormViewComponent;
