// LINT_TAG D010E318E02D9B88166ED274BBC111B8AEC2CE5C3BEC90CACBCB1C18EF46E3B7
'use strict';
import template from './shipments.html!text';
import controller from './shipments.controller';

let shipmentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default shipmentsComponent;