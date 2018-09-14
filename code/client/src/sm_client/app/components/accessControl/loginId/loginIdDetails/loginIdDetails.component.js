// LINT_TAG 29570BF81578ACE89AEDD88B19347477CD5B19095D444835EA2009ED6E167A4D
'use strict';
import template from './loginIdDetails.html!text';
import controller from './loginIdDetails.controller';

let loginIdDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdDetailsComponent;