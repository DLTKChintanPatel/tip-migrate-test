// LINT_TAG 2DDE5E8813B9F9AA8F859CE766FD56EFE0DD4C04BE57191972C99D285F1FA36C
'use strict';
import template from './gtProcessPmResult.html-modified.js';
import controller from './gtProcessPmResult.controller';

let gtProcessPmResultComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtProcessPmResultComponent;
