// LINT_TAG 5A5C0F082D21D38388A4CC9717343E908E4CFFAE86BB3D6F513FD8CA1BE995EA
'use strict';
import template from './loginIdProjectAccess.html-modified.js';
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
