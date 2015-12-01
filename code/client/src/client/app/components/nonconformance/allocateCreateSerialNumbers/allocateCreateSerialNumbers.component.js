'use strict';
import '/styles/devExTheme.css!';
import template from './allocateCreateSerialNumbers.html!text';
import controller from './allocateCreateSerialNumbers.controller';
import './allocateCreateSerialNumbers.css!';

let allocateCreateSerialNumbersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default allocateCreateSerialNumbersComponent;
