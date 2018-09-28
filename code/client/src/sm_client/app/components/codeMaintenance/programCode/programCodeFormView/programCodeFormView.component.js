// LINT_TAG D99B31B0129A156F4B4877AEE6E1998B21057D657C2C65DA879A2B676E8E2C1F
'use strict';
import template from './programCodeFormView.html!text';
import controller from './programCodeFormView.controller';

let programCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeFormViewComponent;
