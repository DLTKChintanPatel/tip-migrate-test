// LINT_TAG 68CCF49BCBB948D8006F8890CDEC4CF26EF5E2204BD6F071A8B6944148AED2A7
'use strict';
import template from './taskCodeList.html-modified.js';
import controller from './taskCodeList.controller';

let taskCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeListComponent;
