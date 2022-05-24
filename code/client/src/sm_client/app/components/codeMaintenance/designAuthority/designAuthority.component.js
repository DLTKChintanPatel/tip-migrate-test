// LINT_TAG C431151E8A31B605F15A517E0AE31A5805B93A5F20F78037B7F5314907C8A020
'use strict';
import template from './designAuthority.html-modified.js';
import controller from './designAuthority.controller';

let designAuthorityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityComponent;