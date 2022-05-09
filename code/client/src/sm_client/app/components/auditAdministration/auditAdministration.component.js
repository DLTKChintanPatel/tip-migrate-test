'use strict';
import template from './auditAdministration.html';
import controller from './auditAdministrationState.controller';

let auditAdministrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default auditAdministrationComponent;