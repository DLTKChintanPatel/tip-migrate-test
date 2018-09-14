// LINT_TAG 71E44B6F69F3D2ECFAD647C970603A2323B4186A53654A9D974A01E9EA65D986
'use strict';
import template from './causeCode.html!text';
import controller from './causeCode.controller';

let causeCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeComponent;