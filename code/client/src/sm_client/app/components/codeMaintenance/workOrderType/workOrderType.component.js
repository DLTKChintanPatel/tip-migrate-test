// LINT_TAG 64E3DEE51B642E3C39F8DAD95681E85802474F48AB2D80D4BB566D4202D4AA9B
'use strict';
import template from './workOrderType.html!text';
import controller from './workOrderType.controller';

let workOrderTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTypeComponent;