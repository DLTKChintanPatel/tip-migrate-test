// LINT_TAG C8363D8A49E9B0486B3498F764DD7814DF75776617770FBFB431F4572ECAAD7A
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
