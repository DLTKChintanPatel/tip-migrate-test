// LINT_TAG 39C2F4ECB0C3143ECB13F16223FC28356CC8844A917B708E4A871516EEE84628
'use strict';
import template from './standardClosureQuery.html-modified.js';
import controller from './standardClosureQuery.controller';

let standardClosureQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureQueryComponent;
