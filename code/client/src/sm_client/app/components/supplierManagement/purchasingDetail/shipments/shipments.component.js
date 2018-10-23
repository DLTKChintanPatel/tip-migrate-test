// LINT_TAG 57E92EE0C956BC77E8D1E5A7111E603666830ED03CEE891EEB981244E2225D15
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