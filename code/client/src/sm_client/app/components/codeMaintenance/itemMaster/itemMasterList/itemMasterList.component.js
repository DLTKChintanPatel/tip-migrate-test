// LINT_TAG 12199A7AF6B564E3992036D5D1C85B1E7446CBAFEADFB865F82B8DC1D479FD63
'use strict';
import template from './itemMasterList.html!text';
import controller from './itemMasterList.controller';

let itemMasterListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterListComponent;
