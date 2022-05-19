// LINT_TAG 94B17CA23CB3894896CD029E66655414EF44DCF317FBED4D55E0242F429BE10
'use strict';
import template from './cmTypeRelCaType.html-modified.js';
import controller from './cmTypeRelCaType.controller';

let cmTypeRelCaTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default cmTypeRelCaTypeComponent;