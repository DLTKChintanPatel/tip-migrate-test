// LINT_TAG 82E9DB73ADA987C9E5F3E675DE5BE47FD55B83ED6E2CB397A18F79776F5DC91E
'use strict';
import template from './repair.html!text';
import controller from './repair.controller';

let repairComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairComponent;
