// LINT_TAG C0C2FF03CE7FDA475B11CEED91EA2525DE2A8C9154277C2E70D54B3E5A564FCC
'use strict';
import template from './partCriticalityCodeList.html-modified.js';
import controller from './partCriticalityCodeList.controller';

let partCriticalityCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partCriticalityCodeListComponent;
