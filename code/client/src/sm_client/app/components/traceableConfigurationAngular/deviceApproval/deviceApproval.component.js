'use strict';
import template from './deviceApproval.html-modified.js';
import controller from './deviceApproval.controller';

let deviceApprovalComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default deviceApprovalComponent;