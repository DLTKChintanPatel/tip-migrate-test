// LINT_TAG 8D46743FB54D081F0D9C81C0AB581C3BAC20F517F35ECAC8AB1578F14F231800
'use strict';
import template from './findingCodeFormView.html-modified.js';
import controller from './findingCodeFormView.controller';

let findingCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default findingCodeFormViewComponent;
