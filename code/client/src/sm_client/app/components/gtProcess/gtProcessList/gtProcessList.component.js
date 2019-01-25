// LINT_TAG 3812C498F128B833D9A2EA69FB6B93FBC9F900FD8302F7E3C400805841FB186D
'use strict';
import template from './gtProcessList.html!text';
import controller from './gtProcessList.controller';

let gtProcessListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtProcessListComponent;
