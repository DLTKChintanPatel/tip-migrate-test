// LINT_TAG 2594CC0F8A6176A0EAEE786CFE6123C8EDFD6DF0720276D875A5FA5C0B62F7D5
'use strict';

import template from './riMaintenanceClauseCode.html!text';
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
