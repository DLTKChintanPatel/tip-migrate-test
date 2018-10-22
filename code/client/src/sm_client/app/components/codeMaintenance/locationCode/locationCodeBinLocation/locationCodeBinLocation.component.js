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
