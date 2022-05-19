// LINT_TAG 302465584A6FC57D99ECE3AE84C7B74632D35CAF056325CB5B8755BD6C61C40A
'use strict';
import template from './causeCodeQuery.html-modified.js';
import controller from './causeCodeQuery.controller';

let causeCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeQueryComponent;
