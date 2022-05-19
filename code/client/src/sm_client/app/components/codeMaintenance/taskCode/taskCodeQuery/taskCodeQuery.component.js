// LINT_TAG 708EC4E7584529B304E9E16AF2AAE205D56EEB0C712E875040F738A528FA62F5
'use strict';
import template from './taskCodeQuery.html-modified.js';
import controller from './taskCodeQuery.controller';

let taskCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeQueryComponent;
