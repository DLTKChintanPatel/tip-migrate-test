// LINT_TAG 5A3716D3F849E3A34C3F5D157812FF5E09502697EF086BA7617979F2385F0F57
'use strict';
import template from './taskCodeFormView.html!text';
import controller from './taskCodeFormView.controller';

let taskCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeFormViewComponent;
