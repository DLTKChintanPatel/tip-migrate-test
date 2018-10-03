// LINT_TAG EB8C17B8206E31C6C58741200FC975ED53E45B260A6F70DA69E09C16375C33FA
'use strict';
import template from './workShiftFindForm.html!text';
import controller from './workShiftFindForm.controller';

let workShiftFindFormComponent = function(){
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

export default workShiftFindFormComponent;