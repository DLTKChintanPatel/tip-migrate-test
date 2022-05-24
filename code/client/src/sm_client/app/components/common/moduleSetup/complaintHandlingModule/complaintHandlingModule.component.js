'use strict';
import template from './complaintHandlingModule.html-modified.js';
import controller from './complaintHandlingModule.controller';

let complaintHandlingModuleComponent = function(){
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

export default complaintHandlingModuleComponent;
