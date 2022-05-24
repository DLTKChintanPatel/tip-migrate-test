// LINT_TAG 6AFE6DB858FD595AA5B5F0B1FECCFFF49A21D3127D86D6D94BDABB0A8933129
'use strict';
import template from './machineCodeFormView.html-modified.js';
import controller from './machineCodeFormView.controller';

let machineCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default machineCodeFormViewComponent;
