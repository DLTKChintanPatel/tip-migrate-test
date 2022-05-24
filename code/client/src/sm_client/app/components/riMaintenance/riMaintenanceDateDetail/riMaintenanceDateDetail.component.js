// LINT_TAG BFEA898511387BEC3063C1DD839AD847CA6225A698120F355ED8101A5CD5B3C7
'use strict';
import template from './riMaintenanceDateDetail.html-modified.js';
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
