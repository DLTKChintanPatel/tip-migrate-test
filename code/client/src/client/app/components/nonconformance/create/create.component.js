'use strict';
import '/styles/devExTheme.css!';
import template from './create.html!text';
import controller from './create.controller';
import './create.css!';

let createComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default createComponent;
