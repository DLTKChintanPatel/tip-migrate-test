// LINT_TAG BB3B202F474B0A9C0CFDEA7473720B0780B4FBA4737A1DCDC8D8D9AF7BAA07DF
'use strict';
import template from './commodityCodeFormView.html!text';
import controller from './commodityCodeFormView.controller';

let commodityCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeFormViewComponent;
