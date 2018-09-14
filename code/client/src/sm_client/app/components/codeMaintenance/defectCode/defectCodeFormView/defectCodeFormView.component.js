// LINT_TAG 5DC3ABAA0C48A69AA2061B417E8A4E6506216002881A6AFAE3F9377FC98150F0
'use strict';
import template from './defectCodeFormView.html!text';
import controller from './defectCodeFormView.controller';

let defectCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeFormViewComponent;
