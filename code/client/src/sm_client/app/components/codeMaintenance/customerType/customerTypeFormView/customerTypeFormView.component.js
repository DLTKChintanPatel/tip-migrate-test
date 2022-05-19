// LINT_TAG 100B258184B9E029261A4CAD5F9492B4843981733E609A385CF7C436BE7DA0B5
'use strict';
import template from './customerTypeFormView.html-modified.js';
import controller from './customerTypeFormView.controller';

let customerTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerTypeFormViewComponent;
