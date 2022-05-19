// LINT_TAG 5AE243216BBDF3B0838C3F05AF4357BF0AE635CA286FDFF74BF9AD71CF7252D
'use strict';
import template from './rskTypeIntegration.html-modified.js';
import controller from './rskTypeIntegration.controller';

let rskTypeIntegrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskTypeIntegrationComponent;