// LINT_TAG B1C009F8F3670734FC54D1ED0B8E49FC9B85353B6F84A95F06573D2AC5BFAC7C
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
