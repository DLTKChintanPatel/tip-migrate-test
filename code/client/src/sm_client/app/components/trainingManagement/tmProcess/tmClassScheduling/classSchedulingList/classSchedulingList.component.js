// LINT_TAG 2DCCB3BFD57533BDC8F297F054682F155E8ECD2FD9A405E18C9ABB416AAF372D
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
