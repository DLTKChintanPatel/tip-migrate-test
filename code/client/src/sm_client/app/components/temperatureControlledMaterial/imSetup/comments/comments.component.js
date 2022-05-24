// LINT_TAG FA49E610320055F10C04C14423A6E8BB924198CEE7E47E33E40015049A4C18A9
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
