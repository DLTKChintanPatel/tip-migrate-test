// LINT_TAG 9B8AEE78ED5D4CB40211DAEA4D69465A9D18853EA4F94AC3E6DBED6B023353A8
'use strict';
import template from './tmTrainingMethodFormView.html-modified.js';
import controller from './tmTrainingMethodFormView.controller';

let tmTrainingMethodFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingMethodFormViewComponent;
