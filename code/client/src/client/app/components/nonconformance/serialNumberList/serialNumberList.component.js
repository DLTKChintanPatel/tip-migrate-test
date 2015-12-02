'use strict';
import '/styles/devExTheme.css!';
import template from './serialNumberList.html!text';
import controller from './serialNumberList.controller';
import './serialNumberList.css!';

let serialNumberListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default serialNumberListComponent;
