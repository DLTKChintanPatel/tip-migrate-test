// LINT_TAG 3851E53B36597FF982235593DE2CEB79A1CA9EED18D7266F20F852E52DDF9692
'use strict';
import template from './workShiftFindForm.html-modified.js';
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