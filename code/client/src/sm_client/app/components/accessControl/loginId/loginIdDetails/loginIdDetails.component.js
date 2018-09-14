// LINT_TAG 9C99DFA5E85907952046E45961FA5A1B74ADA510C005488639AAF5588205F7D3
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