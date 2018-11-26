// LINT_TAG 68CCF49BCBB948D8006F8890CDEC4CF26EF5E2204BD6F071A8B6944148AED2A7
'use strict';
import template from './dmTaskCodeList.html!text';
import controller from './dmTaskCodeList.controller';

let dmTaskCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmTaskCodeListComponent;
