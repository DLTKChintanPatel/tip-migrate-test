// LINT_TAG 3F35D89206FD4C01F992B24D0C9E720441E0DDD1CE25AD4B0A23BD65ACF5820D
'use strict';
import template from './caTypeComments.html!text';
import controller from './caTypeComments.controller';

let caTypeCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeCommentsComponent;