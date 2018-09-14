// LINT_TAG 9DD52C7F915C917ED02725A176CD6AA2BA99A77B95771143713C3263AD033F9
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
