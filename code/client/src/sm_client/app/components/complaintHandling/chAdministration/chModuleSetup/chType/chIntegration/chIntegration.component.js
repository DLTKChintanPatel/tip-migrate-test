// LINT_TAG F5C45FCE3EBED59E4DA2553D7CFE3249E977E6D4584F6E785DACE87FBFCE2830
'use strict';
import template from './chIntegration.html-modified.js';
import controller from './chIntegration.controller';

let chIntegrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chIntegrationComponent;