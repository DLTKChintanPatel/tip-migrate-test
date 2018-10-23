// LINT_TAG 9436C3F71E0CAC31738A8BFDF05F7B97A0AB0E975EEB2FAF6B02FC455A51ADD9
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
