// LINT_TAG FDA2018F1C1FD28D35444A30B799BF25FA720CDDC6352C6E1733509D76D727E8
'use strict';
import template from './amSpecificCriteria.html-modified.js';
import controller from './amSpecificCriteriaState.controller';

let amSpecificCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaComponent;
