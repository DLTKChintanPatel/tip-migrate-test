// LINT_TAG 47B045F5AA5AB38E37D3F9848976A829C40302B3C950C4EB63C99B026D034FD
'use strict';
import template from './criteriaStatusQuery.html-modified.js';
import controller from './criteriaStatusQuery.controller';

let criteriaStatusQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaStatusQueryComponent;
