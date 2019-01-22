// LINT_TAG 5618BED37BFA344619EDAD991A3152D045A04883B09EC3E1BC33281E1D98527C
'use strict';
import template from './chVoidComplaintList.html!text';
import controller from './chVoidComplaintList.controller';

let chVoidComplaintListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chVoidComplaintListComponent;
