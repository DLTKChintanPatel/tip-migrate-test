// LINT_TAG 88F5C6D50A7CC203AA7C839A01FA8E3D7FB1F26F01AA8034915E2C0DC6111310
'use strict';
import template from './processCodeFormView.html!text';
import controller from './processCodeFormView.controller';

let processCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeFormViewComponent;
