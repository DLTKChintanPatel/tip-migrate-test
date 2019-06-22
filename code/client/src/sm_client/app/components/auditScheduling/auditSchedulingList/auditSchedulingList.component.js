'use strict';
import template from './auditSchedulingList.html!text';
import controller from './auditSchedulingList.controller';

let auditSchedulingListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default auditSchedulingListComponent;
