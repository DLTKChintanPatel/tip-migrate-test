// LINT_TAG 4E719EA56E3CA0335651866AD9A30220D00BB75F5D3E85988DBB863D7057D73B
'use strict';
import template from './chLetterType.html!text';
import controller from './chLetterTypeState.controller';

let chLetterTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeComponent;