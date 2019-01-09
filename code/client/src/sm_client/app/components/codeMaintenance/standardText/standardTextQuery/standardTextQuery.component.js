// LINT_TAG B60DF98D712C1BB62F5207A9A4A8347D7D94DA0D5183736D9522C9DF0C82969D
'use strict';
import template from './standardTextQuery.html!text';
import controller from './standardTextQuery.controller';

let standardTextQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextQueryComponent;
