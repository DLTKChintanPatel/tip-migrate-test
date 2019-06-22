'use strict';
import template from './accessControl.html!text';
import controller from './accessControl.controller';

let accessControlComponent = function(){
	return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default accessControlComponent;
