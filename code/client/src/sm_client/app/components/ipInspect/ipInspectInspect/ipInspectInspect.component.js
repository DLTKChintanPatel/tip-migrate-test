'use strict';
import template from './ipInspectInspect.html-modified.js';
import controller from './ipInspectInspect.controller';

let ipInspectInspectComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipInspectInspectComponent;
