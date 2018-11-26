// LINT_TAG 27668B4431ECE66AF35F596F0BA924A9434939BC7BD3A4CD33A033A05FD895F6
'use strict';
import template from './taskCodeQuery.html!text';
import controller from './taskCodeQuery.controller';

let taskCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeQueryComponent;
