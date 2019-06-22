// LINT_TAG 1E36F2B1FE20BBBB714F72147A1A4F3FA47B0D8A2277957CA3ED005AAA363916
'use strict';
import template from './chProductComplaint.html!text';
import controller from './chProductComplaint.controller';

let chProductComplaintComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProductComplaintComponent;