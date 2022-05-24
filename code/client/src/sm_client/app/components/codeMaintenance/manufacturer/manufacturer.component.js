// LINT_TAG 23983B235784003A9AD2F4A667189548CF8A8EC052095CAFFAA33862B816F0E6
'use strict';
import template from './manufacturer.html-modified.js';
import controller from './manufacturerState.controller';

let manufacturerComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerComponent;