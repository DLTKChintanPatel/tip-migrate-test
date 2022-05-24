// LINT_TAG 1F6F06348F01E990920308D1F3819E42EF0832F8D75F307F90F9B513BDDF7BDB
'use strict';
import template from './designAuthorityList.html-modified.js';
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
