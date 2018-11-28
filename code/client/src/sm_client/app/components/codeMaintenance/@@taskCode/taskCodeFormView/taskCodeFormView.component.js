// LINT_TAG 975B71F9575EDD31130209D12D65809C1DC5C45FF435D47828741CE1819D0171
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
