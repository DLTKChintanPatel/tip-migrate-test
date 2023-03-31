// LINT_TAG FD708246ADF678D28345ACE26F27CF0E228F0C0B881C96714AAB3C0BFF5A23C2
'use strict';
import template from './receivingInspectionModule.html-modified.js';
import controller from './receivingInspectionModule.controller';

let receivingInspectionModuleComponent = function(){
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

export default receivingInspectionModuleComponent;
