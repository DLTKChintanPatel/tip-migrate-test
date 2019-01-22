// LINT_TAG B87523CC0389CFDDB65C116B48C240D352161468CE31F3DFACD5D2BF39B83767
'use strict';
import template from './tmClass.html!text';
import controller from './tmClass.controller';

let tmClassSchedulingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmClassSchedulingComponent;
