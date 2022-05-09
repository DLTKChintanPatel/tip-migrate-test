'use strict';
import template from './ncApprovals.html';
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