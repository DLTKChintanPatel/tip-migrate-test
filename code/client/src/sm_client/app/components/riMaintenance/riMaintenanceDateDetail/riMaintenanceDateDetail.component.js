// LINT_TAG B55CC6411BB1B982FD0160446DFC387F76FBE64FFC3082C89B11F086CB1BB2D6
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
