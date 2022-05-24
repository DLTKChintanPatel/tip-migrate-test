// LINT_TAG E6164F229DED7811E95AD955D0D04EA9401EC1F00D1F646B79EDED15EDB5E0E9
'use strict';
import template from './rskTypeComments.html-modified.js';
import controller from './rskTypeComments.controller';

let rskTypeCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskTypeCommentsComponent;