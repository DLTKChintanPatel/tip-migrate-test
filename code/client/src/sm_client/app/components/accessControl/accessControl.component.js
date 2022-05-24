'use strict';
import template from './accessControl.html-modified.js';
import controller from './accessControl.controller';

let accessControlComponent = function(){
	return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default accessControlComponent;
