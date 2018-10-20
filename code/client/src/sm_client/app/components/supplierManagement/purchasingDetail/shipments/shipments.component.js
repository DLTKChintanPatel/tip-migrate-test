// LINT_TAG 2D66BC778151DCD84D9A65B85F81F6E07905B6FB1E486C359818729EA6ABFA00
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