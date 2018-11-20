// LINT_TAG 8F4FBCB8DE06CB092D0924AAE86B15A11578AEE08DAB92DCEEF8451A55BCE0CB
'use strict';
import '/styles/devExTheme.css!';
import template from './amTypeCriteria.html!text';
import controller from './amTypeCriteria.controller';

let amTypeCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeCriteriaComponent;
