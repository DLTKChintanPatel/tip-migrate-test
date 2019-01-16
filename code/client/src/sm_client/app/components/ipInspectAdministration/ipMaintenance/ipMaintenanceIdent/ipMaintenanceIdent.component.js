// LINT_TAG 310ECB8864F8333C39805146FEDA83044E920B21CCD7896216871AB37E66D0E8
'use strict';
import template from './ipMaintenanceIdent.html!text';
import controller from './ipMaintenanceIdent.controller';

let ipMaintenanceIdentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipMaintenanceIdentComponent;
