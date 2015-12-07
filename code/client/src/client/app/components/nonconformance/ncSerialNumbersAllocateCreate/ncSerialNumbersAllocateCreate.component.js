'use strict';
import '/styles/devExTheme.css!';
import template from './ncSerialNumbersAllocateCreate.html!text';
import controller from './ncSerialNumbersAllocateCreate.controller';
import './ncSerialNumbersAllocateCreate.css!';

let ncSerialNumbersAllocateCreateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncSerialNumbersAllocateCreateComponent;
