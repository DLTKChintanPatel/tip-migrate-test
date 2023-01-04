// LINT_TAG 15CD49022CB7A7E86F8435459A87D0548A44B6BAA9EADDF23F15A3113D488AD9
'use strict';
import template from './riCommonCriteria.html-modified.js';
import controller from './riCommonCriteriaState.controller';

let riCommonCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaComponent;