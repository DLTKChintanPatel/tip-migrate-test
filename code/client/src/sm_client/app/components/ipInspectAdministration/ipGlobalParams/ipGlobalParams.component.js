// LINT_TAG 683D05CA5FC0C700CEF36A07CC6B5F2F8ADE7FBBD6284B257005ABF3E907EB4F
'use strict';
import template from './ipGlobalParams.html-modified.js';
import controller from './ipGlobalParamsState.controller';

let ipGlobalParamsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipGlobalParamsComponent;