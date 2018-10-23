// LINT_TAG 3D1C0520E5D083EEB9F293EFECE3D9D821994A5C76DD118EFD2764724F0CDEC2
'use strict';
import template from './locationCodeList.html!text';
import controller from './locationCodeList.controller';

let locationCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeListComponent;
