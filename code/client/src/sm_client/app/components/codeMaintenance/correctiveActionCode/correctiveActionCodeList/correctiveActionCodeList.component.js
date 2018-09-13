// LINT_TAG 36398744AC40E7C04A3BF313F92F7E1AE60E61275582FCE55E3EDC7E9055585
'use strict';
import template from './correctiveActionCodeList.html!text';
import controller from './correctiveActionCodeList.controller';

let correctiveActionCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeListComponent;
