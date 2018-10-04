// LINT_TAG 759771DC3068D1F8940366B77ECE7CE628FFD9A1181BAA02DB0F348A719E213B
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