// LINT_TAG 6611057A3637BD38554A37F786238BF7281BD8DE77EB6FDA482552B74AC4D36B
'use strict';
import template from './comments.html-modified.js';
import controller from './comments.controller';

let commentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commentsComponent;
