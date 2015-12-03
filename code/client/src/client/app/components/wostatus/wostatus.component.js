'use strict';
import '/styles/devExTheme.css!';
import template from './wostatus.html!text';
import controller from './wostatus.controller';
import './wostatus.css!';

let wostatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default wostatusComponent;
