// LINT_TAG 7DD97D0E4B2EBBEEC39BCD4941022B96C97F797C205C566424101DBF76D3E120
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
