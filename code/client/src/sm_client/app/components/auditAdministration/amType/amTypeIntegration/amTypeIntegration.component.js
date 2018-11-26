// LINT_TAG 92B752AF5165DA6F8816E00C2E6E35633EB66F6B8D39BB582A9AA9CCB7FDA9FE
'use strict';
import template from './amTypeIntegration.html!text';
import controller from './amTypeIntegration.controller';

let amTypeIntegrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeIntegrationComponent;
