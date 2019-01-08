// LINT_TAG 3E7AC3EE93C9EF231F8A4191066A04A849345321CE45AA083C328EBDBC2B56D3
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
