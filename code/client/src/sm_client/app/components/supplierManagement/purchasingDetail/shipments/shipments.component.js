// LINT_TAG 45B59C42612A2D58C483C59043563E8DD179F1EBF05E24CD8FCC19486A3AD0DE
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