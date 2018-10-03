// LINT_TAG DCB70CA5BDE694E89C98B3A477C74C3D4B8095BC19C6248A9F9E74CECD57B9D2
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