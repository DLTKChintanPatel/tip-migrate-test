// LINT_TAG 722F8D52CB7DDD5F64E7224F4B97295D205B6646CB0AB697F8070492A2104BB1
'use strict';
import template from './tmEscalationList.html!text';
import controller from './tmEscalationList.controller';

let tmEscalationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmEscalationListComponent;
