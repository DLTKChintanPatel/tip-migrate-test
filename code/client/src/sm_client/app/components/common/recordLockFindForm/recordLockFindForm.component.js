// LINT_TAG 978F5C9DB29C1A0EB19C5B65DB231EF899C9BA2BAB32D66F4A4BB3CEA6FF7DCF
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