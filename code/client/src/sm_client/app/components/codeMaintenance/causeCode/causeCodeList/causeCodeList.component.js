// LINT_TAG 5D716D92C96D1E686D5E7ABDE04AA9A1B4E0DDCC4397A36B871731095097D8C2
'use strict';
import template from './causeCodeList.html-modified.js';
import controller from './causeCodeList.controller';

let causeCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeListComponent;
