// LINT_TAG 1EE9DC3C069E59E1E495ED90C0A692F57561F28D3BEB0976C444AC23D74CC137
'use strict';
import template from './locationCode.html!text';
import controller from './locationCode.controller';

let locationCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeComponent;
