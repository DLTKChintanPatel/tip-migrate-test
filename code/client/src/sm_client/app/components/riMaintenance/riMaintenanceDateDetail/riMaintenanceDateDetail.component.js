// LINT_TAG FB7AFBAF9DC7284C91711B4B0ECA83B2B3D63EC7F6D2E6D28987E656C1409584
'use strict';
import template from './riMaintenanceDateDetail.html!text';
import controller from './riMaintenanceDateDetail.controller';

let riMaintenanceDateDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintenanceDateDetailComponent;
