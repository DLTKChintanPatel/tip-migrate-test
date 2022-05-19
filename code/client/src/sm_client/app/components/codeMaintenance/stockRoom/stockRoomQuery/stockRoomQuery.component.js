// LINT_TAG 2B6B1A45CFCBC7EE36920B04AFC67221E1FD292E5B31B3A11D56197D9AE82A28
'use strict';
import template from './stockRoomQuery.html-modified.js';
import controller from './stockRoomQuery.controller';

let stockRoomQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomQueryComponent;
