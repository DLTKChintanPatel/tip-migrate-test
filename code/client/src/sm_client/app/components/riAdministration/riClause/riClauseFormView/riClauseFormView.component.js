// LINT_TAG 2E0E7D8265CEB868C3582802AE81EFCC4480EBC82C93F562DAC4BC55A6AA22BF
'use strict';
import template from './riClauseFormView.html-modified.js';
import controller from './riClauseFormView.controller';

let riClauseFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riClauseFormViewComponent;
