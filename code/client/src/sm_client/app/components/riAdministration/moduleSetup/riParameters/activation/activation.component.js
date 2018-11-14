// LINT_TAG E85AE272FBE9D3FE88DE99EF1D2ED0CD4AEA3C629F9C73D709F1B546864D7EF8
'use strict';
import template from './activation.html!text';
import controller from './activation.controller';

let activationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default activationComponent;
