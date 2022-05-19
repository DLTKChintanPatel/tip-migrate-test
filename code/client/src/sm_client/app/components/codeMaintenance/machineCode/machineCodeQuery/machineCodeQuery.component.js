// LINT_TAG 7D76E9151B1A59F13F58BB521E1FABB30FBFAE28FE508A89B106C46BB1EE8BAA
'use strict';
import template from './machineCodeQuery.html-modified.js';
import controller from './machineCodeQuery.controller';

let machineCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default machineCodeQueryComponent;
