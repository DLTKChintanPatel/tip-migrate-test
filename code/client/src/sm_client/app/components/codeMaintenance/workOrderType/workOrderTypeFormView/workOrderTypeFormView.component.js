// LINT_TAG D62F7F01F01F6C33E563D901FE9B07558CD7E825A43860403C08232A19ED8792
'use strict';
import template from './workOrderTypeFormView.html!text';
import controller from './workOrderTypeFormView.controller';

let workOrderTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTypeFormViewComponent;
