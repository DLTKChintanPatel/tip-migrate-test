// LINT_TAG 7F06D49D26575A77282AB4D4EE6C20D60FC00425E072CFFDD875C89FF4F205A7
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
