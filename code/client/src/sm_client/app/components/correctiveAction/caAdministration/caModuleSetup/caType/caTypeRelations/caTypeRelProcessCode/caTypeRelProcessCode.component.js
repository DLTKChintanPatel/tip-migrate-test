// LINT_TAG 54368290114AF25AF7A283297518EB589E4BDAB2CD4007FEF938CE8467D54F10
'use strict';
import template from './caTypeRelProcessCode.html!text';
import controller from './caTypeRelProcessCode.controller';

let caTypeRelProcessCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelProcessCodeComponent;