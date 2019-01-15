// LINT_TAG B68E460879551DC84643AFF830A6E31A8C8F238DCBAB2CCDB3AE950E134C1D83
'use strict';
import template from './sourceCode.html!text';
import controller from './sourceCodeState.controller';

let sourceCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeComponent;