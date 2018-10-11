// LINT_TAG 9684CC73E13B337D9175E5F29C8903D9E1186364DB7AC418842669F2EAC979EB
'use strict';
import template from './customerMasterGeneral.html!text';
import controller from './customerMasterGeneral.controller';

let customerMasterGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterGeneralComponent;
