// LINT_TAG 243A133FA0C8CBF66BC57DFB43D50CB3AA8765EFCB57075C1D3383A7F89A225E
'use strict';
import template from './manufacturerFormView.html!text';
import controller from './manufacturerFormView.controller';

let manufacturerFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerFormViewComponent;
