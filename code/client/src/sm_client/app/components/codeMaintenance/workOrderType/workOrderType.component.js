// LINT_TAG CF5B1C14664ECABDC777812EECE82B48B8C62D11F3764C4E41BF25A1E44B5C54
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