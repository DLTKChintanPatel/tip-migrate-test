// LINT_TAG DD739A84F2457A3D03725A5DD5F34FDA63DD58F4602A8EDEE6FF9D8E7683C052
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