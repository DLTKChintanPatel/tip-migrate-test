// LINT_TAG 3DFA34967BA87FCE298807B1B02DD55DAD2315F90C05909A2A1C4624639EF3A7
'use strict';
import template from './federalSupplyCode.html!text';
import controller from './federalSupplyCode.controller';

let federalSupplyCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default federalSupplyCodeComponent;
