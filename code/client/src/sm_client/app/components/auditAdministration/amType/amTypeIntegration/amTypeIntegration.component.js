// LINT_TAG 9992AC92D705EDA5E554920E9192AE59170BD8724CEB59DAC9E748B0A891E3B3
'use strict';
import '/styles/devExTheme.css!';
import template from './amTypeIntegration.html!text';
import controller from './amTypeIntegration.controller';

let amTypeIntegrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeIntegrationComponent;
