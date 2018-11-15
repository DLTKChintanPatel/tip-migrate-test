// LINT_TAG 9A9FC6456D2BDC8230E13AD9DFDA7957714DB41A55E6F22A39956B7BEE5D2B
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
