// LINT_TAG 4705B9F0F8AC05FF913056A45FFD764D8D63125A19824C5B5FE554E6DDDD3EDE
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
