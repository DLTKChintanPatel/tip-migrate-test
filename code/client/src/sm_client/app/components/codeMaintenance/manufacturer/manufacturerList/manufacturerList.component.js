// LINT_TAG 22A8DBFC9B40C8BD28E07F1F06180E6A486B04255C8BC20AB6A33E1D68EC7951
'use strict';
import template from './manufacturerList.html-modified.js';
import controller from './manufacturerList.controller';

let manufacturerListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerListComponent;
