// LINT_TAG 8A7E8255251F3D7A55F61B6E8B0395D71BE95A83C6D342A48F95924B42076889
'use strict';

import template from './locationCodeBinLocation.html!text';
import controller from './locationCodeBinLocation.controller';

let locationCodeBinLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeBinLocationComponent;
