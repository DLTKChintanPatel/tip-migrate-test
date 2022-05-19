// LINT_TAG 59EB8C5F2DF392C168C96C1C23032B237C4FF05AD46109D939FBC227149BB589
'use strict';
import template from './amSpecificCriteriaList.html-modified.js';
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
