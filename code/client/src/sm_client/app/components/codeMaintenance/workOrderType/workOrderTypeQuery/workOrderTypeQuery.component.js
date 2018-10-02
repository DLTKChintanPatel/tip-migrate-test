// LINT_TAG 4578976C4B08DB9B9E7C94BA4DB77A8E81F6C88DD4E3856530C0627DB6CE9027
'use strict';
import template from './workOrderTypeQuery.html!text';
import controller from './workOrderTypeQuery.controller';

let workOrderTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderTypeQueryComponent;
