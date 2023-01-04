// LINT_TAG 3792005C6AA83DFD80952AEEEA58B924F4978E8BC09078115ACA2E9F963B409D
'use strict';
import template from './trainingManagementModule.html-modified.js';
import controller from './trainingManagementModule.controller';

let trainingManagementModuleComponent = function(){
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

export default trainingManagementModuleComponent;
