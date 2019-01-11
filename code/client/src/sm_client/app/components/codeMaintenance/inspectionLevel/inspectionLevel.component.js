// LINT_TAG 2EBEA05317CE4F7FDDB2D2859971C071864F0B3B8FF119288066D66AA575BE72
'use strict';
import template from './inspectionLevel.html!text';
import controller from './inspectionLevelState.controller';

let inspectionLevelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelComponent;