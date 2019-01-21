// LINT_TAG 9699A6FE2BB5398F241C10867B2D21C849F356DB4F6C92A7C6214ACDDF11DA86
'use strict';
import template from './classSchedulingList.html!text';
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
