// LINT_TAG E2165F8093BA19C19A07B1B10FE53A4F3142A8995F640BDC96CBC1D715349EBC
'use strict';
import template from './amTypeList.html-modified.js';
import controller from './amTypeList.controller';

let amTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeListComponent;