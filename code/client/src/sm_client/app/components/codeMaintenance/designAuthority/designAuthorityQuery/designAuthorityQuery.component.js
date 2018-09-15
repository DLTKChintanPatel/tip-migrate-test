// LINT_TAG 5483F90A3E120113035143ADFB39006CDA7545625F253EA7793FED8D5C896E1D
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
