// LINT_TAG 7F92DEC3BE0A882EF6F75532B1991A99FA37A21C86329E81A6CAF9227346EF5E
'use strict';
import template from './assetStatusQuery.html-modified.js';
import controller from './assetStatusQuery.controller';

let assetStatusQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusQueryComponent;
