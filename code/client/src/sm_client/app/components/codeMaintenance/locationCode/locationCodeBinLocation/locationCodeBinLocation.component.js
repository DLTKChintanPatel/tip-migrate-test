// LINT_TAG AC15019FD0E4BF5006D094540ADC3449F64C328FA9542BA3DB7306B218F83F21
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
