// LINT_TAG 429FC19D1C1E65DE123EF340BFD156FD05CBB05C3C09B588E628A8A5E3E2FC31
'use strict';
import template from './dmCategory.html!text';
import controller from './dmCategoryState.controller';

let dmCategoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryComponent;