// LINT_TAG 347D51A505E77BB28BCB4C115F2F6CAD7C1C25EA649B1EE7EF230E517EB2A78
'use strict';
import template from './reportSetup.html!text';
import controller from './reportSetup.controller';

let reportSetupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default reportSetupComponent;
