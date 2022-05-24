// LINT_TAG 77CDCF543DF504C673AC3D1464BE0BCADE83135153A6BDF25DC68A5079A3CF4E
'use strict';
import template from './classSchedulingList.html-modified.js';
import controller from './classSchedulingList.controller';

let classSchedulingListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default classSchedulingListComponent;
