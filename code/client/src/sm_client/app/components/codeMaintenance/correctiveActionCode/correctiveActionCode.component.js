// LINT_TAG B19B8270E4B8E5E673874FE6B464A93CCD117BFCE3F43DAC8A60232BF23BFCF3
'use strict';
import template from './correctiveActionCode.html!text';
import controller from './correctiveActionCode.controller';

let correctiveActionCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeComponent;