// LINT_TAG ADAFE2CF2D647B144BD5F578AC18C38B6727CF8D22872F14B5162BEC5130B61E
'use strict';
import template from './dmAssociatedPartNumbers.html-modified.js';
import controller from './dmAssociatedPartNumbers.controller';

let dmAssociatedPartNumbersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmAssociatedPartNumbersComponent;