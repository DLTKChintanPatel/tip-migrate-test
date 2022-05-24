'use strict';
import template from './caApprovals.html-modified.js';
import controller from './caApprovals.controller';

let caApprovalsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caApprovalsComponent;