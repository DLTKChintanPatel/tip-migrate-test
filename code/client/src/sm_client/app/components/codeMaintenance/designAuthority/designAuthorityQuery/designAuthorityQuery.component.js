// LINT_TAG 137A49CECE0672B54129AD7FDB77C16C70C6B4E2D4FC45FDA8074138AAE89710
'use strict';
import template from './designAuthorityQuery.html!text';
import controller from './designAuthorityQuery.controller';

let designAuthorityQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityQueryComponent;
