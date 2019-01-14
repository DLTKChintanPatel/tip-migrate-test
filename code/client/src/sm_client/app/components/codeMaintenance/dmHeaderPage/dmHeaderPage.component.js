// LINT_TAG 2BCF43E77796B2139CFB82692A323D43A39735FE160439B25B875238729065C0
'use strict';
import template from './dmHeaderPage.html!text';
import controller from './dmHeaderPage.controller';

let dmHeaderPageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmHeaderPageComponent;