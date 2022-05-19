// LINT_TAG 35301EBE3CE0844C26EE7AD374626A40E089C09962F381494B0D8FBA42A0DB7E
'use strict';
import template from './spcParametersComments.html-modified.js';
import controller from './spcParametersComments.controller';

let spcParametersCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default spcParametersCommentsComponent;
