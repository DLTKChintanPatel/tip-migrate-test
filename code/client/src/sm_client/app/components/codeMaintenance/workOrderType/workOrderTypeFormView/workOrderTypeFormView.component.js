// LINT_TAG 67B0315D1D6D90984AF0E1333E4430C2244EE8021D122F60802397C07CD7E67C
'use strict';
import template from './workOrderTypeFormView.html-modified.js';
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
