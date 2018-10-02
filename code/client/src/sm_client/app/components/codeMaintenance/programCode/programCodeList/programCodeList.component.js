// LINT_TAG D8029914BC148DFB8FDEE69C4E6C1233FC29C99EB61213F57F06CBE547F50CEF
'use strict';
import template from './programCodeList.html!text';
import controller from './programCodeList.controller';

let programCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeListComponent;
