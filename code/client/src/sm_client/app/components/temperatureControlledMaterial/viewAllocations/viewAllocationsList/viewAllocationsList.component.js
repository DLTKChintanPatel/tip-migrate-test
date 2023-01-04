// LINT_TAG 77CDCF543DF504C673AC3D1464BE0BCADE83135153A6BDF25DC68A5079A3CF4E
'use strict';
import template from './viewAllocationsList.html-modified.js';
import controller from './viewAllocationsList.controller';

let viewAllocationsListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default viewAllocationsListComponent;
