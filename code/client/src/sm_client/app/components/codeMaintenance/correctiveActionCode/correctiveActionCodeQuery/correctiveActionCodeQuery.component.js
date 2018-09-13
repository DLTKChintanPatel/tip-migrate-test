// LINT_TAG DF2AEB45C38B69EC817C41A9B63122195DD80100A0DD94CFC5216C11DB6EE93E
'use strict';
import template from './correctiveActionCodeQuery.html!text';
import controller from './correctiveActionCodeQuery.controller';

let correctiveActionCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeQueryComponent;
