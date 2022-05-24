// LINT_TAG EEA8B5244429C0A4B594C9A165A9AC9FA86B26373CB6BC2027F7393FA64DFCF2
'use strict';
import template from './designAuthorityQuery.html-modified.js';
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
