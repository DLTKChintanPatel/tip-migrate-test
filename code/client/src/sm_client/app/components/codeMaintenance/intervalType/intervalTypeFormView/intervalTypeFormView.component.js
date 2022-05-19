// LINT_TAG D870C9BAC542CE0D39C950AAC60DBD7B20C248B78034E09289D572F7DEB10EBF
'use strict';
import template from './intervalTypeFormView.html-modified.js';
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
