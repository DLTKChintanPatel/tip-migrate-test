// LINT_TAG A8E9695105B589551AE501CE9054412F4065F1ED88BBBCC692A043DE8DED777F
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