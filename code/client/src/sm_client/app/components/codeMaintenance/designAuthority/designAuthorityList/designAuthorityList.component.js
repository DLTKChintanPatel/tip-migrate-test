// LINT_TAG B210111455AE6C428D7FE153A9A2F5D35D98F2C6B427C650B7ADB473B232ADC6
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
