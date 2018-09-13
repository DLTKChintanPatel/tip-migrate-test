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
