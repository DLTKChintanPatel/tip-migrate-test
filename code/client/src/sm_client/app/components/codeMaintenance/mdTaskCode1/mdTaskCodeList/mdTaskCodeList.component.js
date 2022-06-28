// LINT_TAG FDDE696EB1E58F9538A2698D88F9191054A989606F27C453BA0FACD95CA11801
'use strict';
import template from './mdTaskCodeList.html-modified.js';
import controller from './mdTaskCodeList.controller';

let mdTaskCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdTaskCodeListComponent;
