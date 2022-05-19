'use strict';
import template from './rskClosure.html-modified.js';
import controller from './rskClosure.controller';

let rskClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskClosureComponent;
