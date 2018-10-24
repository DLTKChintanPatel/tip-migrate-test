// LINT_TAG 791511EF91B1AEB37072C8F6AAFA175632B18A2958FBB5F41853FB534CC338A6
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
