// LINT_TAG E314FDBB90877389CFEA3D99A9CADA5F5DAB4B23D8020BAEABF898CC591AD858
'use strict';
import template from './repairOrder.html!text';
import controller from './repairOrder.controller';

let repairOrderComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderComponent;