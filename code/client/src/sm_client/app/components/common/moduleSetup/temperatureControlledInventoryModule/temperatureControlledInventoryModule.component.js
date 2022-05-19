// LINT_TAG C6E851CAD84F6275E03EE046193029DF9B4753BA0BE3CE1AF4E6172D94E396F7
'use strict';
import template from './temperatureControlledInventoryModule.html-modified.js';
import controller from './temperatureControlledInventoryModule.controller';

let temperatureControlledInventoryModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
						pagescope: '='
		},
		bindToController: true
	};
};

export default temperatureControlledInventoryModuleComponent;
