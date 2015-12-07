'use strict';
import '/styles/devExTheme.css!';
import template from './ncSerialNumberList.html!text';
import controller from './ncSerialNumberList.controller';
import './ncSerialNumberList.css!';

let ncSerialNumberListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncSerialNumberListComponent;
