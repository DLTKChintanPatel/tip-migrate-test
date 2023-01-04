// LINT_TAG 48A77196F57DE8DA3A5B4E244F800A5579E6679786B60E3AEB5E645C461A5922
'use strict';
import template from './chTypeRelProgramCode.html-modified.js';
import controller from './chTypeRelProgramCode.controller';

let chTypeRelProgramCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeRelProgramCodeComponent;