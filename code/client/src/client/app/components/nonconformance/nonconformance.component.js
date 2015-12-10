'use strict';
import '/styles/devExTheme.css!';
import template from './nonconformance.html!text';
import controller from './nonconformance.controller';
import './nonconformance.css!';

let nonconformanceComponent = function(){
	return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default nonconformanceComponent;
