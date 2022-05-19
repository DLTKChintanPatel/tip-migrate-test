// LINT_TAG A1F345E16327E9BE677CF8A98B013001531B33374FD0726317926C6E920148D9
'use strict';
import template from './correctiveActionCodeQuery.html-modified.js';
import controller from './correctiveActionCodeQuery.controller';

let correctiveActionCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeQueryComponent;
