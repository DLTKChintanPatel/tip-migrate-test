// LINT_TAG 588A2F99584B376159A3E5B7CF1C939A2DA61F991FA58E9FD06D7F0A2979685A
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
