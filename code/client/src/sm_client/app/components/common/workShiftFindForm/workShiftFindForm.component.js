// LINT_TAG 147231606BABCE332876B1780BC14E945F0213A8EB72D9FF3C3268D361F1032C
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