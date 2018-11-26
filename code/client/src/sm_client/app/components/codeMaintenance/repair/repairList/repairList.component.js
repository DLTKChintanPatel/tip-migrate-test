// LINT_TAG 36EB6373E25188F48675A740E89EF53658FD3FE42F8F9184131F071C04F32CB9
'use strict';
import template from './repairList.html!text';
import controller from './repairList.controller';

let repairListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairListComponent;
