'use strict';
import '/styles/devExTheme.css!';
import template from './list.html!text';
import controller from './list.controller';
import './list.css!';

let listComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default listComponent;
