// LINT_TAG 18CFD1BC37C6E0AF573CC0548E788D8F5F3933395CF979E287932413B5378A8A
'use strict';
import template from './loginIdProjectAccess.html!text';
import controller from './loginIdProjectAccess.controller';

let loginIdProjectAccessComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdProjectAccessComponent;
