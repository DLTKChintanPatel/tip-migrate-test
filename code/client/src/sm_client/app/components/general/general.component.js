// LINT_TAG D95D581777D1D488CAA04CFAA0A4C52FB793C382A5C830EDF83DD5AA0D16B0C5
'use strict';
import template from './general.html-modified.js';
import controller from './general.controller';

let generalComponent = function(){
	return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default generalComponent;
