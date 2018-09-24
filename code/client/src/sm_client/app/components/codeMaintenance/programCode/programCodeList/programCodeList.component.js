// LINT_TAG BF2E8DA74355F88409F4EB3D3FD7B459A643ACECBE467A43D4B207F4EB26ECAD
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
