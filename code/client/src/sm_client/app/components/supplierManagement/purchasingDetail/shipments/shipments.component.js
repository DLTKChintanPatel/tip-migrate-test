// LINT_TAG E957A633F227CE069F7719D5AF51BA12512327B21B644D62BDD94019B6C63EF9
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