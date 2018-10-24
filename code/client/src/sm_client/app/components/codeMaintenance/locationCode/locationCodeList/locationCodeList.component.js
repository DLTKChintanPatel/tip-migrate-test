// LINT_TAG 54B3222E83E16C30203A539E71937F593AAC29D39CEA0C90F07A6D79BA7B2CF8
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
