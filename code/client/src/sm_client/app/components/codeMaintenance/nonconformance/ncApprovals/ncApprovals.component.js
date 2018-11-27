// LINT_TAG 4AB24A7F1268EC72AB4D00117CB30BE201C7DFE249382E74E558713ED1E7F32D
'use strict';
import template from './ncApprovals.html!text';
import controller from './ncApprovals.controller';

let ncApprovalsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncApprovalsComponent;