// LINT_TAG 9F8594E176CD026FE45EF97F492B622A418E48A44EEFF27A8A9927435C39A03D
'use strict';
import template from './repairOrderFormView.html-modified.js';
import controller from './repairOrderFormView.controller';

let repairOrderFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderFormViewComponent;