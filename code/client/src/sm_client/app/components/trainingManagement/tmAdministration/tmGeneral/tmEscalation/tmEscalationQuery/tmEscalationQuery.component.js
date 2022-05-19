// LINT_TAG 390BCE278738356E3B3CFF92D9AAA5AA0AC0E8E2123A0DB1FBDB967B0F332A2B
'use strict';
import template from './tmEscalationQuery.html-modified.js';
import controller from './tmEscalationQuery.controller';

let tmEscalationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmEscalationQueryComponent;
