// LINT_TAG F44D051DAF86232FE3A28C476D0A1FEEF1C9B2BEF3A6D3A717BD5BC6CC17C71
'use strict';
import '/styles/devExTheme.css!';
import template from './amTypeActivation.html!text';
import controller from './amTypeActivation.controller';

let amTypeActivationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeActivationComponent;
