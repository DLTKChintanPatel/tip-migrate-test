// LINT_TAG DB7E97E58D40711DBE3E5386BC0C2FA590088874A2BA13A7CDD669AAB3D7A86A
'use strict';
import template from './programCodeQuery.html!text';
import controller from './programCodeQuery.controller';

let programCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeQueryComponent;
