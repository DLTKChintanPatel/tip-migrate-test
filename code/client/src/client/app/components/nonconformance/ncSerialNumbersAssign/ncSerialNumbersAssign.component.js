'use strict';
import '/styles/devExTheme.css!';
import template from './ncSerialNumbersAssign.html!text';
import controller from './ncSerialNumbersAssign.controller';
import './ncSerialNumbersAssign.css!';

let ncSerialNumbersAssignComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncSerialNumbersAssignComponent;
