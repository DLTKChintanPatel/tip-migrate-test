// LINT_TAG A4A3F2C417C5036BEC1CC44C0613ED3CF80C3E160FEF76AF6F05AF332E59444D
'use strict';
import template from './intervalTypeList.html-modified.js';
import controller from './intervalTypeList.controller';

let intervalTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default intervalTypeListComponent;
