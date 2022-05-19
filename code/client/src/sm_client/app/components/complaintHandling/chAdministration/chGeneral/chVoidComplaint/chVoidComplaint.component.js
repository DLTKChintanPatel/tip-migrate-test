// LINT_TAG 97384FC21CF08283A7719011DF96CF88C0E3E07C4C32F0C81A7992DBF6F2A0D4
'use strict';
import template from './chVoidComplaint.html-modified.js';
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