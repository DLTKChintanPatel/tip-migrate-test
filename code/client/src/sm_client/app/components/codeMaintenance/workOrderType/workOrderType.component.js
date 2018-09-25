// LINT_TAG BC88EC6C5608379FD8205BDCB706B5999B0046604975958922B4DBCB9DB0633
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