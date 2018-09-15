// LINT_TAG D20CA09E8FEF9892B4A494C5ED4CC1EC2797A8AEC81BB595D8021422AF42822E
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
