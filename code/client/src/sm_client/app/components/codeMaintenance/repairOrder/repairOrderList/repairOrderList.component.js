// LINT_TAG DD4EB12F6E526D56675C90467E9239370727F7B026B59C2AEAB50A519A98E72F
'use strict';
import template from './repairOrderList.html!text';
import controller from './repairOrderList.controller';

let repairOrderListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderListComponent;
