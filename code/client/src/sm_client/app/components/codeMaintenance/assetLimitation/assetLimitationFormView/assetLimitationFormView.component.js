// LINT_TAG 746BACC63DF98CE58BA74666B642A917271781D5BEC8B79584EA3D5D2E4507D5
'use strict';
import template from './assetLimitationFormView.html-modified.js';
import controller from './assetLimitationFormView.controller';

let assetLimitationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetLimitationFormViewComponent;
