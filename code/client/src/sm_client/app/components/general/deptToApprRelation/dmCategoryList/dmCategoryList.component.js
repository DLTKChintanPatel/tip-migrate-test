// LINT_TAG 64664487978B6D1197651AA2C2A597E4501833F6BD30190102B11709DA5BF1D3
'use strict';
import template from './dmCategoryList.html-modified.js';
import controller from './dmCategoryList.controller';

let dmCategoryListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryListComponent;
