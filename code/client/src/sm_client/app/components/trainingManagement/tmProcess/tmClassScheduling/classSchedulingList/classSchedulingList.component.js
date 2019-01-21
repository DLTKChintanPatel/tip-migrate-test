// LINT_TAG 413718101BDF4FDB6070A85032EA3E04574EB0BDC57E93B5CB6EBEF3EC0B64D9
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
