// LINT_TAG AF6523210CC7556B9871C240A3A3981C6C6687342227E9C474262324DAD2C331
'use strict';
import template from './recordLockFindForm.html!text';
import controller from './recordLockFindForm.controller';

let recordLockFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default recordLockFindFormComponent;