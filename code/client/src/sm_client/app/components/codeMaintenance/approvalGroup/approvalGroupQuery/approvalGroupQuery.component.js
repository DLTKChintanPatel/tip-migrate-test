// LINT_TAG 84A7788CB907664B03943B7EA47BFE2A2EBE0564A64A735001FB4AC2217DF612
'use strict';
import template from './approvalGroupQuery.html!text';
import controller from './approvalGroupQuery.controller';

let approvalGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupQueryComponent;
