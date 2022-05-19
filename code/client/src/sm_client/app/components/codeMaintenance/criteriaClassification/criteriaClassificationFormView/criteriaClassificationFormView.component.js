// LINT_TAG A6075A9C49D9CD8F84AC4F23D8AB35ABDFEC6C27DD170537DB46539A1B7BE21
'use strict';
import template from './criteriaClassificationFormView.html-modified.js';
import controller from './criteriaClassificationFormView.controller';

let criteriaClassificationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaClassificationFormViewComponent;
