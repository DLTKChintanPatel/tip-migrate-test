// LINT_TAG 8EF0FC1D5798D3C84D1BA74832377694A108DE24F8D67F829F541D2DD3863A9A
'use strict';
import template from './intervalTypeFormView.html!text';
import controller from './intervalTypeFormView.controller';

let intervalTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default intervalTypeFormViewComponent;
