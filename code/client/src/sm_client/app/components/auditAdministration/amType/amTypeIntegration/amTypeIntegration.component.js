// LINT_TAG F87EE6815E14E13D826A681D3491C44C9C61923A556525FC9EA13B8D3AC64FC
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
