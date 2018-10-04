// LINT_TAG C2D100EF908D7963F0C970F7D61D1438DF0F5C351547B5EE21754D2789DDACB3
'use strict';
import template from './programCodeList.html!text';
import controller from './programCodeList.controller';

let programCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeListComponent;
