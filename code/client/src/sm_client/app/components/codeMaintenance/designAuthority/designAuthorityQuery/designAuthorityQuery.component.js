'use strict';
import template from './designAuthorityQuery.html!text';
import controller from './designAuthorityQuery.controller';

let designAuthorityQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityQueryComponent;
