// LINT_TAG 2CABE9D628649BF4EE58666BAEA2A96A12462AB36B927FA654E8EC3ACD72B9F3
'use strict';
import template from './sourceCodeList.html!text';
import controller from './sourceCodeList.controller';

let sourceCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeListComponent;
