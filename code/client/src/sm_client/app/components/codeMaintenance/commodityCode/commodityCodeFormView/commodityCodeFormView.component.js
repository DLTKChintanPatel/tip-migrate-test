// LINT_TAG 965ACDF5DD4EBC611AA661F1F2ABEBCE07D81D24D176984A397F5186052D9C0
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
