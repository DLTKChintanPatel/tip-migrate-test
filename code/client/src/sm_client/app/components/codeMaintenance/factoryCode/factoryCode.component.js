// LINT_TAG 2F78B581AE0F559A08B295C9F22AA54E53D34BEB88B0545DA44566989BE2D39F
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
