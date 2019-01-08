// LINT_TAG CC02D724058A6143D54476A1F1BA89DCDE94DB6D18C59A7BFFA788A8B3214AF1
'use strict';
import template from './criteriaClassificationFormView.html!text';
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
