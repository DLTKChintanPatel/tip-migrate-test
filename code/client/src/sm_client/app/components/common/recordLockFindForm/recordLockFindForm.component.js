// LINT_TAG 39F2DFB77AA40475E6F774A1CC9FFCE6A7697156BFAAFF27BB66CE371B64A4B4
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