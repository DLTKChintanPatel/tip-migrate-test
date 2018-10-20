// LINT_TAG B25CCD0992939963656AF35D747B7553C4291578E08BCE5605F18AD131079045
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
