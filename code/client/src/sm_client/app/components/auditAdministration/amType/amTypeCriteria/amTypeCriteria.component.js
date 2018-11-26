// LINT_TAG 64D43E59150832167278CC47105FB02E3F14DF575DD0463FFCF27F6DCAB1F0FF
'use strict';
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
