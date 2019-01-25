// LINT_TAG 122BAF500C10EA4F3D6B4B378854634C108D3C3BA89A9BD228D9C6928305D50C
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
