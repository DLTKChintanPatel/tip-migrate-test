// LINT_TAG 1212E8D0C57AF9D668D0D4E05CD314A59E32FAE922ABCC51229DE4E9FBA37CDA
'use strict';
import template from './dispositionCodeFormView.html!text';
import controller from './dispositionCodeFormView.controller';

let dispositionCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeFormViewComponent;
