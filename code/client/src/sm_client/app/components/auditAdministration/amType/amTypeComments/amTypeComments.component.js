// LINT_TAG 852BD45888F12A922EAA779E349C653686B8793A02ECFC456E7F01AFF3077E7F
'use strict';
import template from './amTypeComments.html-modified.js';
import controller from './amTypeComments.controller';

let amTypeCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeCommentsComponent;
