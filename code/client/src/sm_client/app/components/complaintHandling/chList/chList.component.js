// LINT_TAG 42F0EA621B4D2B7358416B11BEC67E2A6E3209AD7044800D4C76D6CFE4B74CA9
'use strict';
import template from './chList.html-modified.js';
import controller from './chList.controller';

let chListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chListComponent;
