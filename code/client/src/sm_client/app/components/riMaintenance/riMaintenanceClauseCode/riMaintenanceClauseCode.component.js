// LINT_TAG 3F222A57797C802CBC5CC8547FD08421226AD7D1A16AD0F665A15624C7106D4D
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
