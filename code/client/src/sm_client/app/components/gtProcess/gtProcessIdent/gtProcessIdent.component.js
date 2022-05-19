// LINT_TAG E1129B6CC2E072016F927FE89C357CA052B1B4871115E0DEAE3488C436EA742F
'use strict';
import template from './gtProcessIdent.html-modified.js';
import controller from './gtProcessIdent.controller';

let gtProcessIdentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtProcessIdentComponent;
