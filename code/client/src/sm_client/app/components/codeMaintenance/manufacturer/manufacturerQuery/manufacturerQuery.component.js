// LINT_TAG 1C0C93A8D48EA73D758BA91A418CDC53E3546F11891CB450B7F312BEEA0EA3FF
'use strict';
import template from './manufacturerQuery.html-modified.js';
import controller from './manufacturerQuery.controller';

let manufacturerQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerQueryComponent;
