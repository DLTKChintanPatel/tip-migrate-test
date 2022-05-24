// LINT_TAG 29E5E2B593F9942C096A76B3DB76F7C58A8241C907855FFE4EB8B26239708370
'use strict';

import template from './riMaintenanceClauseCode.html-modified.js';
import controller from './riMaintenanceClauseCode.controller';

let riMaintenanceClauseCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintenanceClauseCodeComponent;
