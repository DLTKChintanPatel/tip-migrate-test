// LINT_TAG 903D1963187799E978BAE212C5F8757155A712E1D08329ED61A96504370C5AA1
'use strict';

import template from './amPartGroupList.html!text';
import controller from './amPartGroupList.controller';

let amPartGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amPartGroupListComponent;
