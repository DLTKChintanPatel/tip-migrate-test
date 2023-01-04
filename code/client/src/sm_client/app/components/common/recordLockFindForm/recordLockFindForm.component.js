// LINT_TAG AE53FDEE94569AB0C428D6CC65D2A033AD7FCFAF17B23A003FF99D2F2BC575A1
'use strict';
import template from './recordLockFindForm.html-modified.js';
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