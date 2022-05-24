// LINT_TAG 5D0D3373480788F636A00C552A976AB71F0F0FC5BD0DD187D98FD33856E2E7EB
'use strict';
import template from './findingCodeList.html-modified.js';
import controller from './findingCodeList.controller';

let findingCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default findingCodeListComponent;
