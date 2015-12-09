'use strict';
import '/styles/devExTheme.css!';
import template from './error.html!text';
import controller from './error.controller';
import './error.css!';

let errorComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default errorComponent;
