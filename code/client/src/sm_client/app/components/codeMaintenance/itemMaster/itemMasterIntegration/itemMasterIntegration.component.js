// LINT_TAG B88497CD0DFBDABA511643D7F3AD84202D8AD7A2537F4026B9D08B5301FC6D8F
'use strict';
import template from './itemMasterIntegration.html-modified.js';
import controller from './itemMasterIntegration.controller';

let itemMasterIntegrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterIntegrationComponent;
