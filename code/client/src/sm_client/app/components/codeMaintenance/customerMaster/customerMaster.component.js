// LINT_TAG 1CDA08E83BE359D28E666A15CACE91283E7F29ADC35E0B15B4EF927A688072CD
'use strict';
import template from './customerMaster.html!text';
import controller from './customerMaster.controller';

let customerMasterComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterComponent;