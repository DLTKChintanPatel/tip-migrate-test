// LINT_TAG 1892A6F7D83DC03F41D4345C53A051B182F06BE2CDED2E06F8930D6954AFAD4E
'use strict';
import template from './amTypeCriteria.html-modified.js';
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
