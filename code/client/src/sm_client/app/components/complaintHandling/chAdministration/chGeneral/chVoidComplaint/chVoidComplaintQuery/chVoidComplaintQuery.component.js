// LINT_TAG 368AA2D3A62DBFC26A2E2D85EA91EF25538CCF267F3E21FF115DFF120C365560
'use strict';
import template from './chVoidComplaintQuery.html!text';
import controller from './chVoidComplaintQuery.controller';

let chVoidComplaintQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chVoidComplaintQueryComponent;
