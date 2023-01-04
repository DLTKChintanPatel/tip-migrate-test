// LINT_TAG D72936B7FDF24F4D235F11A40E1DB5C18C609C601A184255F7565123F47B833C
'use strict';
import template from './repairOrderList.html-modified.js';
import controller from './repairOrderList.controller';

let repairOrderListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderListComponent;
