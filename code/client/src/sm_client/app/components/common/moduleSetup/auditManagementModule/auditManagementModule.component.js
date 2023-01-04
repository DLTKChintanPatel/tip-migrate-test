'use strict';
import template from './auditManagementModule.html-modified.js';
import controller from './auditManagementModule.controller';

let auditManagementModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default auditManagementModuleComponent;
