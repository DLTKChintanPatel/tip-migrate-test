// LINT_TAG 40C101FFCCFDD165790521E71DD665A5767F68B8F701448D5064AB454EF2A6A4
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