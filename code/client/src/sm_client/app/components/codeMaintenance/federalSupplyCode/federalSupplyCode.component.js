// LINT_TAG 89B559ACC4A77789ABACA61A68C1B7618E0511C4B118E42F9AE407EC40C0A98C
'use strict';
import template from './federalSupplyCode.html !text';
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
