// LINT_TAG 32E83356B406778088290035D33F100CE0BE55C6656A18FEC2BB3046DD471F7D
'use strict';
import template from './actionQuery.html-modified.js';
import controller from './actionQuery.controller';

let actionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default actionQueryComponent;
