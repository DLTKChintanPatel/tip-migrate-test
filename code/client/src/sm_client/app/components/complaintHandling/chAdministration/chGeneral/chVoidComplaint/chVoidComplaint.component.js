// LINT_TAG 77954720E6779001068F2F84025824636AFA4A2F672B234E3D8AE8379CC43A9F
'use strict';
import template from './chVoidComplaint.html!text';
import controller from './chVoidComplaintState.controller';

let chVoidComplaintComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chVoidComplaintComponent;