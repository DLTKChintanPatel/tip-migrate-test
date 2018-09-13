// LINT_TAG D9857CA53229646163D7A08E82DC108977A8BF804E4E96908CB8EC399ED31A48
'use strict';
import template from './currentBusinessUnit.html!text';
import controller from './currentBusinessUnit.controller';

let currentBusinessUnitComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default currentBusinessUnitComponent;
