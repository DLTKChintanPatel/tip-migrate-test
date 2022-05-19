'use strict';
import template from './ncClosure.html-modified.js';
import controller from './ncClosure.controller';

let ncClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncClosureComponent;