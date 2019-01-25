// LINT_TAG B321DCB8D94D3BA47C6D9E52B78488D19F3334689B95686F66CC38D15BA8E5B7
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