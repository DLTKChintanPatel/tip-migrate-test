// LINT_TAG 7C353F5E5766D9D1A2EEBA3B58AFC47A82F4E8E021D58CFBCD4DE9C65525991D
'use strict';
import template from './sourceCodeFormView.html!text';
import controller from './sourceCodeFormView.controller';

let sourceCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeFormViewComponent;
