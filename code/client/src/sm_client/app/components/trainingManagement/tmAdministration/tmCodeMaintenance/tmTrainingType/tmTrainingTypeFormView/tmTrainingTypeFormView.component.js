// LINT_TAG E0A83E22FE8E3E5ED86D13F30DE76EF2292A2C6075417D79DF095568543E1434
'use strict';
import template from './tmTrainingTypeFormView.html-modified.js';
import controller from './tmTrainingTypeFormView.controller';

let tmTrainingTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingTypeFormViewComponent;
