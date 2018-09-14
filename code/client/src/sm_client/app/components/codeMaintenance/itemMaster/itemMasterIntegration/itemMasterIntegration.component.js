'use strict';
import template from './itemMasterIntegration.html!text';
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
