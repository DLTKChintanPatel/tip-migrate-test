// LINT_TAG C5DF168E9D3A266BB1D330D3B15746FEE0778DA5EB611C83405657FE13E381A1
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
