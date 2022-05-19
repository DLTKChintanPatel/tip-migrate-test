'use strict';
import template from './ipInspectIdent.html-modified.js';
import controller from './ipInspectIdent.controller';

let ipInspectIdentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipInspectIdentComponent;
