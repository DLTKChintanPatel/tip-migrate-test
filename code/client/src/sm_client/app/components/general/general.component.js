// LINT_TAG 9B758AF0E02B1160B2140AAE532E541B95955D5118794F7BFAE014EE4E12D936
'use strict';
import template from './general.html!text';
import controller from './general.controller';

let generalComponent = function(){
	return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default generalComponent;
