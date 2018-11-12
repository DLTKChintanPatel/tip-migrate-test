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
