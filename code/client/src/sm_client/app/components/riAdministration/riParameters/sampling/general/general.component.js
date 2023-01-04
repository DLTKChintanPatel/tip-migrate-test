// LINT_TAG 960CD417D0D6F5AD12340C6E5F08DD6825E1082A887886F54249B4F728ABA2CA
'use strict';
import template from './general.html-modified.js';
import controller from './general.controller';

let generalComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default generalComponent;
