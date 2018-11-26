// LINT_TAG AD9E14C31190261581DB7E419FA03259A7B4C924DCCF5A7172A27E257EBC7393
'use strict';
import template from './repairFormView.html!text';
import controller from './repairFormView.controller';

let repairFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairFormViewComponent;
