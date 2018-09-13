'use strict';
import template from './designAuthority.html!text';
import controller from './designAuthority.controller';

let designAuthorityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityComponent;