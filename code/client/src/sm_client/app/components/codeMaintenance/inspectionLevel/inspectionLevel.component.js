// LINT_TAG 3A61070BBF5DBE4FC2DF17AF960DCE1637F1283D8690C323708D55D5F4005F1
'use strict';
import template from './inspectionLevel.html-modified.js';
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