// LINT_TAG 19D804B858475E3E81DB82D687EC947D5C7CAA017C860FF7AFD4C558856C776C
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
