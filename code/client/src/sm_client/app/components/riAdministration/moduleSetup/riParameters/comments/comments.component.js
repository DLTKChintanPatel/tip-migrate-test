// LINT_TAG D7A8ED4BAAFECA48BC69B4F35AB82911072F90FD33EE339426E483DD73C4B2A8
'use strict';
import template from './comments.html!text';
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
