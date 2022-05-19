'use strict';
import template from './dmApprovals.html-modified.js';
import controller from './dmApprovals.controller';

let dmApprovalsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmApprovalsComponent;