// LINT_TAG 9CAC8852194DAFA0F3CB583B160BD6DEB5B16A1F38542F0A01BC9FA26CFDB9E4
'use strict';
import template from './keyWordQuery.html!text';
import controller from './keyWordQuery.controller';

let keyWordQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordQueryComponent;
