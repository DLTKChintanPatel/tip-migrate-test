// LINT_TAG C85F0DB1142519195DABF6A460602EEE4FF799639BEAC8C35340E973AFE2F39F
'use strict';
import template from './amSpecificCriteriaList.html!text';
import controller from './amSpecificCriteriaList.controller';

let amSpecificCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaListComponent;
