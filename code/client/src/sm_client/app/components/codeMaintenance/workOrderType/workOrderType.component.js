// LINT_TAG C298668D06122D912F1B1441110E6D517EFD8A2A6A103736EA469EDDBC163E88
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