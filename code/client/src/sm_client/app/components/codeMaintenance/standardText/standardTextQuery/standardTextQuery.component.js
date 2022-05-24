// LINT_TAG A1F64D646691B469B3E736034160B00561894F1EEEE966AC1DBBBE0FEBB08037
'use strict';
import template from './standardTextQuery.html-modified.js';
import controller from './standardTextQuery.controller';

let standardTextQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextQueryComponent;
