// LINT_TAG 76FED69F22DE3E6E57D300A7B7A8D6887461DA359DB0F6F3057E70199A9FFB64
'use strict';
import template from './riCriteriaClassificationFormView.html!text';
import controller from './riCriteriaClassificationFormView.controller';

let riCriteriaClassificationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaClassificationFormViewComponent;
