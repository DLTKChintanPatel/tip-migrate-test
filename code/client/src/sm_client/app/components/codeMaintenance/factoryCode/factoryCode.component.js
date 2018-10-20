// LINT_TAG C75EFF9A364476BBA28A4F5A57A0CCD35BAF6F5A915275AC0F8108C4F53C1D48
'use strict';
import template from './factoryCode.html!text';
import controller from './factoryCode.controller';

let factoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeComponent;
