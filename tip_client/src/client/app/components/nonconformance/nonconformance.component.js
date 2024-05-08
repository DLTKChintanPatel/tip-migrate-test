'use strict';
import template from './nonconformance.html!text';
import controller from './nonconformance.controller';

let nonconformanceComponent = function(){
	return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default nonconformanceComponent;
