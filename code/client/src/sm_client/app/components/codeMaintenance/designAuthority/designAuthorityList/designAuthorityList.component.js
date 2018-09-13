// LINT_TAG 44BC5444F7F6E72266E6A699365642F6DDDC38C3B2D5841A1DB949297E61169F
'use strict';
import template from './designAuthorityList.html!text';
import controller from './designAuthorityList.controller';

let designAuthorityListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityListComponent;
