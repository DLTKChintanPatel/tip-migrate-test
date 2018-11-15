// LINT_TAG 2870236160E360C5290CB21018A767C24C099350F68574E0C0CAD4E1CD0EE6E6
'use strict';
import template from './integration.html!text';
import controller from './integration.controller';

let integrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default integrationComponent;
