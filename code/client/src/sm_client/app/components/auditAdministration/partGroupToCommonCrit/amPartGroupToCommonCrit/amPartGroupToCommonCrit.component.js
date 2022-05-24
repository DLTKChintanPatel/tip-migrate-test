// LINT_TAG F077274683E5AAA7F5C430623697FB2636B97F1CFA2B22D69C63A9F3EF1E61F9
'use strict';
import template from './amPartGroupToCommonCrit.html-modified.js';
import controller from './amPartGroupToCommonCrit.controller';

let amPartGroupToCommonCritComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amPartGroupToCommonCritComponent;