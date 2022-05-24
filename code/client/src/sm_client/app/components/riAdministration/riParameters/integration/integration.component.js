// LINT_TAG DEC8095BC0803117CC97C246E8F7A657350013DBE93F6B7BA526142231E87ED7
'use strict';
import template from './integration.html-modified.js';
import controller from './integration.controller';

let integrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default integrationComponent;
