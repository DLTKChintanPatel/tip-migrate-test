'use strict';
import '/styles/devExTheme.css!';
import template from './assignSerialNumbers.html!text';
import controller from './assignSerialNumbers.controller';
import './assignSerialNumbers.css!';

let assignSerialNumbersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assignSerialNumbersComponent;
