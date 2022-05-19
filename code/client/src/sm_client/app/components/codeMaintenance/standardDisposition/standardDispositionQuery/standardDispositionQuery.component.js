// LINT_TAG 3CA673F180FD22263B7389D744BFA13448DDAF6A62B653E9879C42A3B5578767
'use strict';
import template from './standardDispositionQuery.html-modified.js';
import controller from './standardDispositionQuery.controller';

let standardDispositionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionQueryComponent;
