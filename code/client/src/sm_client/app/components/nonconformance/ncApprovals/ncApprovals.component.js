'use strict';
import template from './ncApprovals.html-modified.js';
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