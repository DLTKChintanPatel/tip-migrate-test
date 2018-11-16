// LINT_TAG FAE150BD0BC1D76AC8BA44B852F389C8F294C759A31CD64BEE07F48AE07A6097
'use strict';
import template from './dmCategoryList.html!text';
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
